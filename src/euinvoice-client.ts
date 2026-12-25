import {
  AccountApi,
  Configuration,
  FacturXInvoicesControllerGenerateXmlProfileEnum,
  FranceFRApi,
  InvoicesApi,
  InvoicesControllerGenerateXRechnungSyntaxEnum,
  type FacturXInputDto,
  type FacturXParsedDto,
  type FacturXReportDto,
  type FetchAPI,
  type InitOverrideFunction,
  type InputInvoiceDto,
  type InvoiceValidationReportDto,
  type HttpFile,
} from './generated/src/index.js';

export interface EuInvoiceClientOptions {
  apiKey: string | ((name: string) => string | Promise<string>);
  basePath?: string;
  fetchApi?: FetchAPI;
}

export type InvoiceDocumentContentType = 'application/xml' | 'text/xml' | 'application/pdf';
export type FacturXProfile = `${FacturXInvoicesControllerGenerateXmlProfileEnum}`;

const facturXProfiles = {
  MINIMUM: FacturXInvoicesControllerGenerateXmlProfileEnum.Minimum,
  BASIC: FacturXInvoicesControllerGenerateXmlProfileEnum.Basic,
  EN16931: FacturXInvoicesControllerGenerateXmlProfileEnum.En16931,
} satisfies Record<FacturXProfile, FacturXInvoicesControllerGenerateXmlProfileEnum>;

function withDocumentContentType(contentType: InvoiceDocumentContentType): InitOverrideFunction {
  return async ({ init }) => ({
    ...init,
    headers: {
      ...init.headers,
      'Content-Type': contentType,
    },
  });
}

export class FacturXInvoicesClient {
  constructor(private readonly api: FranceFRApi) {}

  async generateXml(request: { facturXInputDto: FacturXInputDto; profile?: FacturXProfile }): Promise<string> {
    const { facturXInputDto, profile } = request;
    if (profile !== undefined && !Object.hasOwn(facturXProfiles, profile)) {
      throw new TypeError('Unsupported Factur-X XML profile.');
    }
    return this.api.facturXInvoicesControllerGenerateXml({
      facturXInputDto,
      profile: profile === undefined ? undefined : facturXProfiles[profile],
    });
  }

  generatePdf(request: { facturXInputDto: FacturXInputDto }): Promise<HttpFile> {
    return this.api.facturXInvoicesControllerGeneratePdf(request);
  }

  validate(
    document: Blob,
    contentType: InvoiceDocumentContentType = 'application/xml',
  ): Promise<FacturXReportDto> {
    return this.api.facturXInvoicesControllerValidateInvoice(
      { body: document },
      withDocumentContentType(contentType),
    );
  }

  parse(
    document: Blob,
    contentType: InvoiceDocumentContentType = 'application/xml',
  ): Promise<FacturXParsedDto> {
    return this.api.facturXInvoicesControllerParseInvoice(
      { body: document },
      withDocumentContentType(contentType),
    );
  }
}

export interface InvoiceMarketClients {
  readonly de: { readonly invoices: InvoicesApi };
  readonly fr: { readonly invoices: FacturXInvoicesClient };
}

export class EuInvoiceClient {
  readonly account: AccountApi;
  readonly invoices: InvoicesApi;
  readonly markets: InvoiceMarketClients;

  constructor(options: EuInvoiceClientOptions) {
    const configuration = new Configuration({
      apiKey: options.apiKey,
      basePath: options.basePath,
      fetchApi: options.fetchApi,
    });

    this.account = new AccountApi(configuration);
    this.invoices = new InvoicesApi(configuration);
    this.markets = {
      de: { invoices: this.invoices },
      fr: { invoices: new FacturXInvoicesClient(new FranceFRApi(configuration)) },
    };
  }

  generateXRechnung(
    request: { syntax: 'ubl' | 'cii'; inputInvoiceDto: InputInvoiceDto },
  ): Promise<string> {
    return this.invoices.invoicesControllerGenerateXRechnung({
      ...request,
      syntax:
        request.syntax === 'ubl'
          ? InvoicesControllerGenerateXRechnungSyntaxEnum.Ubl
          : InvoicesControllerGenerateXRechnungSyntaxEnum.Cii,
    });
  }

  generateZugferd(request: { inputInvoiceDto: InputInvoiceDto }): Promise<HttpFile> {
    return this.invoices.invoicesControllerGenerateZugferd(request);
  }

  parseInvoice(
    document: Blob,
    contentType: InvoiceDocumentContentType = 'application/xml',
  ): Promise<InputInvoiceDto> {
    return this.invoices.invoicesControllerParseInvoice(
      { body: document },
      withDocumentContentType(contentType),
    );
  }

  validateInvoice(
    document: Blob,
    contentType: InvoiceDocumentContentType = 'application/xml',
  ): Promise<InvoiceValidationReportDto> {
    return this.invoices.invoicesControllerValidateInvoice(
      { body: document },
      withDocumentContentType(contentType),
    );
  }

  getCredits() {
    return this.account.accountControllerGetCredits();
  }

  getUsage() {
    return this.account.accountControllerGetUsage();
  }
}
