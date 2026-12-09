import {
  AccountApi,
  Configuration,
  InvoicesApi,
  InvoicesControllerGenerateXRechnungSyntaxEnum,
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

export class EuInvoiceClient {
  readonly account: AccountApi;
  readonly invoices: InvoicesApi;

  constructor(options: EuInvoiceClientOptions) {
    const configuration = new Configuration({
      apiKey: options.apiKey,
      basePath: options.basePath,
      fetchApi: options.fetchApi,
    });

    this.account = new AccountApi(configuration);
    this.invoices = new InvoicesApi(configuration);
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
      this.withDocumentContentType(contentType),
    );
  }

  validateInvoice(
    document: Blob,
    contentType: InvoiceDocumentContentType = 'application/xml',
  ): Promise<InvoiceValidationReportDto> {
    return this.invoices.invoicesControllerValidateInvoice(
      { body: document },
      this.withDocumentContentType(contentType),
    );
  }

  getCredits() {
    return this.account.accountControllerGetCredits();
  }

  getUsage() {
    return this.account.accountControllerGetUsage();
  }

  private withDocumentContentType(contentType: InvoiceDocumentContentType): InitOverrideFunction {
    return async ({ init }) => ({
      ...init,
      headers: {
        ...init.headers,
        'Content-Type': contentType,
      },
    });
  }
}
