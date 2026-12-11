<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless\Service;

/**
 * @phpstan-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 *
 * @psalm-import-type RequestOptionsArray from \Zoneless\Util\RequestOptions
 */
class InvoiceService extends AbstractService
{
    /**
     * Lists all invoices, or the invoices for a specific customer. The invoices
     * are returned sorted by creation date, with the most recently created
     * invoices appearing first.
     *
     * @see https://docs.zoneless.com/invoices/list
     *
     * @param null|array{collection_method?: string, created?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, customer?: string, customer_account?: string, due_date?: array{gt?: int, gte?: int, lt?: int, lte?: int}|int, ending_before?: string, expand?: string[], limit?: int, starting_after?: string, status?: string, subscription?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Collection<\Zoneless\Invoice>
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function all($params = null, $opts = null)
    {
        return $this->requestCollection('get', '/v1/invoices', $params, $opts);
    }

    /**
     * Creates a draft invoice for a given customer. The invoice remains a draft
     * until you finalize it, which allows you to pay or send the invoice to
     * your customer.
     *
     * @see https://docs.zoneless.com/invoices/create
     *
     * @param null|array{account_tax_ids?: null|string[], application_fee_amount?: int, auto_advance?: bool, automatic_tax?: array{enabled: bool, liability?: array{account?: string, type: string}}, automatically_finalizes_at?: int, collection_method?: string, currency?: string, custom_fields?: array{name: string, value: string}[], customer?: string, customer_account?: string, days_until_due?: int, default_payment_method?: null|string, default_source?: null|string, default_tax_rates?: string[], description?: null|string, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[]|string, due_date?: int, effective_at?: null|int, expand?: string[], footer?: null|string, from_invoice?: array{action: string, invoice: string}, issuer?: array{account?: string, type: string}, metadata?: null|array<string, null|string>, number?: null|string, on_behalf_of?: null|string, payment_settings?: array{default_mandate?: string, payment_method_options?: array{crypto?: array{setup_future_usage?: string}}, payment_method_types?: string[]}, pending_invoice_items_behavior?: string, rendering?: array{amount_tax_display?: string, pdf?: array{page_size?: string}, template?: string, template_version?: int}, shipping_cost?: array{shipping_rate?: string, shipping_rate_data?: array{delivery_estimate?: array{maximum?: array{unit: string, value: int}, minimum?: array{unit: string, value: int}}, display_name: string, fixed_amount?: array{amount: int, currency: string, currency_options?: array<string, array{amount: int, tax_behavior?: string}>}, metadata?: null|array<string, null|string>, tax_behavior?: string, tax_code?: string, type?: string}}, shipping_details?: null|array{address: array{city?: string, country?: string, line1?: string, line2?: string, postal_code?: string, state?: string}, name: string, phone?: string}, statement_descriptor?: null|string, subscription?: string, transfer_data?: array{amount?: int, destination: string}} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function create($params = null, $opts = null)
    {
        return $this->request('post', '/v1/invoices', $params, $opts);
    }

    /**
     * Permanently deletes a one-off invoice draft. This cannot be undone.
     * Attempts to delete invoices that are no longer in a draft state will
     * fail; once an invoice has been finalized, or if it is for a subscription,
     * it must be voided.
     *
     * @see https://docs.zoneless.com/invoices/delete
     *
     * @param string $id
     * @param null|array $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function delete($id, $params = null, $opts = null)
    {
        return $this->request('delete', $this->buildPath('/v1/invoices/%s', $id), $params, $opts);
    }

    /**
     * Drafts are finalized automatically before sending and attempting payment
     * on invoices. Use this method to finalize a draft invoice manually.
     *
     * @see https://docs.zoneless.com/invoices/finalize
     *
     * @param string $id
     * @param null|array{auto_advance?: bool, expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function finalizeInvoice($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/invoices/%s/finalize', $id), $params, $opts);
    }

    /**
     * Marking an invoice as uncollectible is useful for keeping track of bad
     * debts that can be written off for accounting purposes.
     *
     * @see https://docs.zoneless.com/invoices/mark_uncollectible
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function markUncollectible($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/invoices/%s/mark_uncollectible', $id), $params, $opts);
    }

    /**
     * Payment is collected automatically on invoices for customers on
     * subscriptions. Use this endpoint to attempt payment on an invoice outside
     * of the normal collection schedule. Collection settles in USDC on Solana.
     *
     * @see https://docs.zoneless.com/invoices/pay
     *
     * @param string $id
     * @param null|array{expand?: string[], forgive?: bool, mandate?: string, off_session?: bool, paid_out_of_band?: bool, payment_method?: string, source?: string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function pay($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/invoices/%s/pay', $id), $params, $opts);
    }

    /**
     * Retrieves the invoice with the given ID.
     *
     * @see https://docs.zoneless.com/invoices/retrieve
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function retrieve($id, $params = null, $opts = null)
    {
        return $this->request('get', $this->buildPath('/v1/invoices/%s', $id), $params, $opts);
    }

    /**
     * Draft invoices are fully editable. Once an invoice is finalized, monetary
     * values and `collection_method` become uneditable. To stop automatic
     * finalization, payment reattempts and reminders, pass
     * `auto_advance=false`.
     *
     * @see https://docs.zoneless.com/invoices/update
     *
     * @param string $id
     * @param null|array{account_tax_ids?: null|string[], application_fee_amount?: int, auto_advance?: bool, automatic_tax?: array{enabled: bool, liability?: array{account?: string, type: string}}, automatically_finalizes_at?: int, collection_method?: string, custom_fields?: array{name: string, value: string}[]|string, days_until_due?: int, default_payment_method?: null|string, default_source?: null|string, default_tax_rates?: string|string[], description?: null|string, discounts?: array{coupon?: string, discount?: string, promotion_code?: string}[]|string, due_date?: int, effective_at?: null|int, expand?: string[], footer?: null|string, issuer?: array{account?: string, type: string}, metadata?: null|array<string, null|string>, number?: null|string, on_behalf_of?: null|string, payment_settings?: array{default_mandate?: string, payment_method_options?: array{crypto?: array{setup_future_usage?: string}}, payment_method_types?: string[]}, rendering?: array{amount_tax_display?: string, pdf?: array{page_size?: string}, template?: string, template_version?: int}, shipping_cost?: array{shipping_rate?: string, shipping_rate_data?: array{delivery_estimate?: array{maximum?: array{unit: string, value: int}, minimum?: array{unit: string, value: int}}, display_name: string, fixed_amount?: array{amount: int, currency: string, currency_options?: array<string, array{amount: int, tax_behavior?: string}>}, metadata?: null|array<string, null|string>, tax_behavior?: string, tax_code?: string, type?: string}}, shipping_details?: null|array{address: array{city?: string, country?: string, line1?: string, line2?: string, postal_code?: string, state?: string}, name: string, phone?: string}, statement_descriptor?: null|string, transfer_data?: array{amount?: int, destination: string}|string} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function update($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/invoices/%s', $id), $params, $opts);
    }

    /**
     * Marks a finalized invoice as void. This cannot be undone. Voiding an
     * invoice is similar to deletion, but it only applies to finalized invoices
     * and maintains a papertrail where the invoice can still be found.
     *
     * @see https://docs.zoneless.com/invoices/void
     *
     * @param string $id
     * @param null|array{expand?: string[]} $params
     * @param null|RequestOptionsArray|\Zoneless\Util\RequestOptions $opts
     *
     * @return \Zoneless\Invoice
     *
     * @throws \Zoneless\Exception\ApiErrorException if the request fails
     */
    public function voidInvoice($id, $params = null, $opts = null)
    {
        return $this->request('post', $this->buildPath('/v1/invoices/%s/void', $id), $params, $opts);
    }
}
