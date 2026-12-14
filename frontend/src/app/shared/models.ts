export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
}

export type ClientSummary = Pick<Client, 'id' | 'name' | 'company'>;

export interface Session {
  client: Client;
  /** For the Notifizz bell: signed by the backend over the client id. */
  notifizzToken: string;
}

export const INVOICE_CURRENCIES = ['EUR', 'USD', 'GBP'] as const;
export type InvoiceCurrency = (typeof INVOICE_CURRENCIES)[number];

export interface Invoice {
  id: string;
  number: string;
  client: ClientSummary;
  description: string;
  /** Money travels in cents, as an integer. */
  amountInCents: number;
  currency: InvoiceCurrency;
  /** YYYY-MM-DD */
  dueDate: string;
  issuedAt: string;
  /** null until the client pays. */
  paidAt: string | null;
}

export interface CreateInvoiceRequest {
  number: string;
  clientId: string;
  description: string;
  amountInCents: number;
  currency: InvoiceCurrency;
  dueDate: string;
}
