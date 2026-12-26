import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const operationExample = /```ts\n([\s\S]*?)```/g;
const modelExample = /## Example\n\n```typescript\n[\s\S]*?const example = \{\n([\s\S]*?)\n\} satisfies (\w+)\n[\s\S]*?```\n\n/;

export async function finalizeGeneratedDocs(directory, spec) {
  const declarations = new Map();
  const enums = new Map();
  for (const folder of ['apis', 'models']) {
    const sourceDirectory = join(directory, 'src', folder);
    for (const file of await readdir(sourceDirectory)) {
      if (!file.endsWith('.ts')) continue;
      const source = await readFile(join(sourceDirectory, file), 'utf8');
      for (const [, name, body] of source.matchAll(/^export interface (\w+) \{\n([\s\S]*?)^\}/gm)) {
        declarations.set(name, new Map(
          [...body.matchAll(/^    (\w+)(\?)?: (.+);$/gm)]
            .map(([, key, optional, type]) => [key, { optional: Boolean(optional), type }]),
        ));
      }
      for (const [, name, body] of source.matchAll(/^export enum (\w+) \{\n([\s\S]*?)^\}/gm)) {
        enums.set(name, new Map(
          [...body.matchAll(/^    (\w+) = '([^']*)',?$/gm)]
            .map(([, member, value]) => [value, member]),
        ));
      }
    }
  }

  const examples = new Map();
  function recordExample(type, value) {
    if (Array.isArray(value) && type?.startsWith('Array<')) {
      for (const item of value) recordExample(type.slice(6, -1), item);
    } else if (value && typeof value === 'object' && declarations.has(type)) {
      if (!examples.has(type)) examples.set(type, value);
      for (const [key, field] of declarations.get(type)) recordExample(field.type, value[key]);
    }
  }
  for (const path of Object.values(spec.paths)) {
    for (const operation of Object.values(path)) {
      for (const message of [operation.requestBody, ...Object.values(operation.responses ?? {})]) {
        const json = message?.content?.['application/json'];
        const type = json?.schema?.$ref?.split('/').at(-1);
        for (const { value } of Object.values(json?.examples ?? {})) recordExample(type, value);
        recordExample(type, json?.example);
      }
    }
  }

  function enumValue(type, value, imports) {
    const member = enums.get(type)?.get(value);
    if (!member) throw new Error(`No ${type} member for ${JSON.stringify(value)}`);
    imports.add(type);
    return `${type}.${member}`;
  }

  function render(value, type, imports, depth) {
    if (enums.has(type)) return enumValue(type, value, imports);
    if (Array.isArray(value) && type?.startsWith('Array<') && value.length) {
      return `[${value.map((item) => render(item, type.slice(6, -1), imports, depth)).join(', ')}]`;
    }
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      const fields = declarations.get(type);
      const indent = '  '.repeat(depth);
      const properties = Object.entries(value)
        .filter(([key, item]) => item !== null || !fields?.get(key)?.optional ||
          fields.get(key).type.includes(' | null'))
        .map(([key, item]) =>
          `${indent}  ${JSON.stringify(key)}: ${render(item, fields?.get(key)?.type, imports, depth + 1)},`);
      return properties.length ? `{\n${properties.join('\n')}\n${indent}}` : '{}';
    }
    return JSON.stringify(value);
  }

  const enumImports = (imports) => imports.size
    ? `import { ${[...imports].sort().join(', ')} } from '@euinvoiceapi/client';\n`
    : '';
  const docs = join(directory, 'docs');
  const pages = [join(directory, 'README.md'), ...(await readdir(docs))
    .filter((file) => file.endsWith('.md')).map((file) => join(docs, file))];
  for (const path of pages) {
    const markdown = await readFile(path, 'utf8');
    const updated = markdown.replace(operationExample, (block, code) => {
      const requestType = code.match(/} satisfies (\w+Request);/)?.[1];
      if (!requestType) {
        return block.replace(/^import type \{ \w+Request \} from '@euinvoiceapi\/client';\n/m, '');
      }
      const fields = declarations.get(requestType);
      if (!fields) throw new Error(`Missing generated request declaration: ${requestType}`);
      const imports = new Set();
      let readsFile = false;
      const example = code.replace(
        /^(    \/\/ [^\n]+\n)?    (\w+): (.+),$/gm,
        (line, comment = '', key, literal) => {
          const field = fields.get(key);
          if (!field) return line;
          if (key === 'body' && ['Blob', 'string'].includes(field.type)) {
            readsFile = true;
            const value = field.type === 'Blob'
              ? "new Blob([await readFile('invoice.xml')])"
              : "await readFile('invoice.xml', 'utf8')";
            return `${comment}    body: ${value},`;
          }
          if (enums.has(field.type) && literal.endsWith('_example')) {
            if (field.optional && key !== 'profile') return '';
            const value = key === 'profile' ? 'EN16931' : enums.get(field.type).keys().next().value;
            return `${comment}    ${key}: ${enumValue(field.type, value, imports)},`;
          }
          return `${comment}    ${key}: ${render(JSON.parse(literal), field.type, imports, 2)},`;
        },
      ).replace(/\n\n(  } satisfies)/, '\n$1');
      const fileImport = readsFile ? "import { readFile } from 'node:fs/promises';\n" : '';
      return `\`\`\`ts\n${fileImport}${enumImports(imports)}${example}\`\`\``;
    }).replace(modelExample, (_section, properties, type) => {
      const fields = declarations.get(type);
      if (!fields) throw new Error(`Missing generated model declaration: ${type}`);
      const value = examples.get(type) ?? Object.fromEntries(
        [...properties.matchAll(/^  "(\w+)": (.+),$/gm)]
          .filter(([, , literal]) => literal !== 'null')
          .map(([, key, literal]) => [
            key,
            fields.get(key)?.type === 'string' || enums.has(fields.get(key)?.type)
              ? literal
              : JSON.parse(literal),
          ]),
      );
      // The generator emits null placeholders when no sample is available.
      if (!Object.keys(value).length ||
          [...fields].some(([key, field]) => !field.optional && !Object.hasOwn(value, key))) return '';
      const imports = new Set();
      const example = render(value, type, imports, 0);
      return `## Example\n\n\`\`\`typescript
${enumImports(imports)}import type { ${type} } from '@euinvoiceapi/client';

const example = ${example} satisfies ${type};
\`\`\`\n\n`;
    });
    await writeFile(path, updated.replace(/[ \t]+$/gm, '').trimEnd() + '\n');
  }
}
