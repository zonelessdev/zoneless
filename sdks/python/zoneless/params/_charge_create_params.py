# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class ChargeCreateParams(TypedDict):
    amount: int
    """
    Amount intended to be collected by this payment. A positive integer in the smallest currency unit. For USDC this is cents (100 = 1 USDC). Supports up to eight digits.
    """
    application_fee_amount: NotRequired[int]
    """
    A fee in the smallest currency unit that will be applied to the charge and transferred to the application owner's account. The request must be made on behalf of a connected account.
    """
    capture: NotRequired[bool]
    """
    Whether to immediately capture the charge. Defaults to `true`. When `false`, the charge issues an authorization and must be captured later. Uncaptured charges expire after a set number of days (7 by default).
    """
    currency: NotRequired[str]
    """
    Currency code, in lowercase. Defaults to `usdc`.
    """
    customer: NotRequired[str]
    """
    The ID of an existing customer that will be charged in this request.
    """
    description: NotRequired[str]
    """
    An arbitrary string which you can attach to a Charge object. It is displayed in the dashboard alongside the charge.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    on_behalf_of: NotRequired[str]
    """
    The connected account ID for which these funds are intended. Use this to set the business of record without triggering an automatic transfer.
    """
    radar_options: NotRequired["ChargeCreateParamsRadarOptions"]
    """
    Options to configure risk assessment.
    """
    receipt_email: NotRequired[str]
    """
    The email address to which this charge's receipt will be sent. The receipt is not sent until the charge is paid. Receipts are not sent for test mode charges.
    """
    shipping: NotRequired["ChargeCreateParamsShipping"]
    """
    Shipping information for the charge. Helps prevent fraud on charges for physical goods.
    """
    source: NotRequired[str]
    """
    A payment source to be charged, such as a payment method or wallet ID. For new integrations, prefer PaymentIntents with `payment_method`.
    """
    statement_descriptor: NotRequired[str]
    """
    Text that appears as the statement descriptor. Limited to 22 characters. Retained for API compatibility; blockchain transfers do not display bank statement descriptors.
    """
    statement_descriptor_suffix: NotRequired[str]
    """
    Suffix concatenated with the account statement descriptor prefix. Retained for API compatibility.
    """
    transfer_data: NotRequired["ChargeCreateParamsTransferData"]
    """
    An optional dictionary including the account to automatically transfer to as part of a destination charge.
    """
    transfer_group: NotRequired[str]
    """
    A string that identifies this transaction as part of a group.
    """


class ChargeCreateParamsRadarOptions(TypedDict):
    session: NotRequired[str]
    """
    A session snapshot of browser and device details used for risk assessment.
    """


class ChargeCreateParamsShipping(TypedDict):
    address: "ChargeCreateParamsShippingAddress"
    """
    Shipping address.
    """
    carrier: NotRequired[str]
    """
    The delivery service that shipped a physical product, such as FedEx, UPS, or USPS.
    """
    name: str
    """
    Recipient name.
    """
    phone: NotRequired[str]
    """
    Recipient phone (including extension).
    """
    tracking_number: NotRequired[str]
    """
    The tracking number for a physical product. If multiple tracking numbers were generated, separate them with commas.
    """


class ChargeCreateParamsShippingAddress(TypedDict):
    city: NotRequired[str]
    """
    City, district, suburb, town, or village.
    """
    country: NotRequired[str]
    """
    Two-letter country code (ISO 3166-1 alpha-2).
    """
    line1: NotRequired[str]
    """
    Address line 1, such as the street, PO Box, or company name.
    """
    line2: NotRequired[str]
    """
    Address line 2, such as the apartment, suite, unit, or building.
    """
    postal_code: NotRequired[str]
    """
    ZIP or postal code.
    """
    state: NotRequired[str]
    """
    State, county, province, or region (ISO 3166-2).
    """


class ChargeCreateParamsTransferData(TypedDict):
    amount: NotRequired[int]
    """
    The amount transferred to the destination account, if specified. By default, the entire charge amount is transferred.
    """
    description: NotRequired[str]
    """
    An arbitrary string attached to the transfer.
    """
    destination: str
    """
    ID of an existing connected account.
    """
