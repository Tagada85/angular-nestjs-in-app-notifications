import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { ApiService } from '../shared/api.service';
import { Invoice } from '../shared/models';

/** The page a payment link opens, e.g. from a notification: /pay/:invoiceId */
@Component({
  selector: 'app-pay-page',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './pay-page.html'
})
export class PayPage implements OnInit {
  /** From the route: /pay/:invoiceId */
  readonly invoiceId = input.required<string>();

  private readonly api = inject(ApiService);

  protected readonly invoice = signal<Invoice | null>(null);
  protected readonly notFound = signal(false);
  protected readonly paying = signal(false);
  protected readonly payError = signal<string | null>(null);

  ngOnInit(): void {
    this.api.getInvoice(this.invoiceId()).subscribe({
      next: (invoice) => this.invoice.set(invoice),
      error: () => this.notFound.set(true)
    });
  }

  /** Simulated payment: the backend marks the invoice paid and Notifizz thanks the client. */
  protected pay(): void {
    this.paying.set(true);
    this.payError.set(null);
    this.api.payInvoice(this.invoiceId()).subscribe({
      next: (invoice) => {
        this.invoice.set(invoice);
        this.paying.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.payError.set(
          error.status === 409 ? 'This invoice is already paid. Reload the page to see it.' : 'The payment failed. Please try again.'
        );
        this.paying.set(false);
      }
    });
  }
}
