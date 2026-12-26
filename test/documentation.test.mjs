import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = fileURLToPath(new URL('..', import.meta.url));
const snippets = (markdown) => [...markdown.matchAll(/^```(?:ts|typescript)\n([\s\S]*?)^```$/gm)]
  .map(([, code]) => code);

test('published TypeScript documentation examples compile in strict mode', async () => {
  const scratch = resolve(root, '.tmp');
  await mkdir(scratch, { recursive: true });
  const directory = await mkdtemp(join(scratch, 'documentation-'));
  try {
    const generated = resolve(root, 'src/generated');
    const files = ['README.md', ...(await readdir(join(generated, 'docs')))
      .filter((name) => name.endsWith('.md')).map((name) => `docs/${name}`)];
    const sources = new Map();
    for (const file of files) {
      const markdown = await readFile(join(generated, file), 'utf8');
      const examples = snippets(markdown);
      if (file.endsWith('Api.md')) {
        assert.equal(examples.length, [...markdown.matchAll(/^## \w+Controller\w+$/gm)].length, file);
      }
      for (const [index, code] of examples.entries()) {
        sources.set(`generated-${file.split('/').at(-1)}-${index + 1}.ts`, code);
      }
    }

    const readme = await readFile(resolve(root, 'README.md'), 'utf8');
    for (const market of ['Germany', 'France', 'Belgium']) {
      const section = readme.split(`\n### ${market}: `)[1]?.split(/\n#{1,3} /)[0] ?? '';
      const examples = snippets(section);
      assert.ok(examples.length > 0, `Missing README examples for ${market}`);
      const setup = market === 'Germany' ? '' :
        "declare const client: import('@euinvoiceapi/client').EuInvoiceClient;\n";
      sources.set(`README-${market}.ts`, setup + examples.join('\n'));
    }

    for (const [name, code] of sources) {
      await writeFile(join(directory, name), code);
    }
    await writeFile(join(directory, 'tsconfig.json'), JSON.stringify({
      compilerOptions: {
        noEmit: true,
        strict: true,
        target: 'ES2022',
        module: 'NodeNext',
        lib: ['ES2022', 'DOM', 'DOM.Iterable'],
        types: ['node'],
      },
      include: ['*.ts'],
    }));
    execFileSync(process.execPath, [resolve(root, 'node_modules/typescript/bin/tsc'), '-p', directory],
      { cwd: root, stdio: 'inherit' });
  } finally {
    await rm(directory, { recursive: true });
  }
});
