import type { Customer } from './Customer';

/** The types of tax ID there are, each named for its country and its kind. */
export const TAX_ID_TYPES = [
  'ad_nrt',
  'ae_trn',
  'al_tin',
  'am_tin',
  'ao_tin',
  'ar_cuit',
  'au_abn',
  'au_acn',
  'au_arn',
  'au_wpn',
  'aw_tin',
  'az_tin',
  'ba_tin',
  'bb_tin',
  'bd_bin',
  'bf_ifu',
  'bg_uic',
  'bh_vat',
  'bj_ifu',
  'bo_tin',
  'br_cnpj',
  'br_cpf',
  'bs_tin',
  'bw_vat',
  'by_tin',
  'ca_bn',
  'ca_gst_hst',
  'ca_pst_bc',
  'ca_pst_mb',
  'ca_pst_sk',
  'ca_qst',
  'cd_nif',
  'ch_uid',
  'ch_vat',
  'ci_vat',
  'cl_tin',
  'cm_niu',
  'cn_tin',
  'co_nit',
  'cr_tin',
  'cv_nif',
  'cz_dic',
  'de_stn',
  'do_rcn',
  'ec_ruc',
  'eg_tin',
  'es_cif',
  'et_tin',
  'eu_oss_vat',
  'eu_vat',
  'fo_vat',
  'fr_siren',
  'fr_siret',
  'fr_spi',
  'gb_vat',
  'ge_vat',
  'gh_tin',
  'gi_tin',
  'gn_nif',
  'hk_br',
  'hr_oib',
  'hu_tin',
  'ic_nif',
  'id_npwp',
  'il_vat',
  'in_gst',
  'is_kt',
  'is_vat',
  'it_cf',
  'jp_cn',
  'jp_rn',
  'jp_trn',
  'ke_pin',
  'kg_tin',
  'kh_tin',
  'kr_brn',
  'kz_bin',
  'la_tin',
  'li_uid',
  'li_vat',
  'lk_vat',
  'ma_vat',
  'md_cf',
  'md_vat',
  'me_pib',
  'mk_vat',
  'mr_nif',
  'mu_vat',
  'mx_rfc',
  'my_frp',
  'my_itn',
  'my_sst',
  'mz_nuit',
  'ng_tin',
  'no_vat',
  'no_voec',
  'np_pan',
  'nz_bn',
  'nz_gst',
  'om_vat',
  'pe_ruc',
  'ph_tin',
  'pl_nip',
  'pt_nif',
  'py_ruc',
  'ro_tin',
  'rs_pib',
  'ru_inn',
  'ru_kpp',
  'sa_vat',
  'sg_gst',
  'sg_uen',
  'si_tin',
  'sm_coe',
  'sn_ninea',
  'sr_fin',
  'sv_nit',
  'th_vat',
  'tj_tin',
  'tr_tin',
  'tt_bir',
  'tt_vat',
  'tw_vat',
  'tz_vat',
  'ua_vat',
  'ug_tin',
  'us_ein',
  'uy_ruc',
  'uz_tin',
  'uz_vat',
  've_rif',
  'vn_tin',
  'za_vat',
  'zm_tin',
  'zw_tin',
] as const;
export type TaxIdType = (typeof TAX_ID_TYPES)[number];

/**
 * A tax ID of a customer, such as a VAT number.
 */
export interface TaxId {
  /** Unique identifier for the object. It is prefixed with `txi_z_`. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'tax_id';
  /** Two-letter ISO code representing the country of the tax ID. */
  country: string | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** ID of the customer. */
  customer: string | Customer | null;
  /** ID of the Account representing the customer. */
  customer_account: string | null;
  /** If the object exists in live mode, the value is true. If the object exists in test mode, the value is false. */
  livemode: boolean;
  /** The account or customer the tax ID belongs to. */
  owner: {
    /** The account being referenced when type is account. */
    account: string | null;
    /** The Connect Application being referenced when type is application. */
    application: string | null;
    /** The customer being referenced when type is customer. */
    customer: string | Customer | null;
    /** The Account representing the customer being referenced when type is customer. */
    customer_account: string | null;
    /**
     * Type of owner referenced.
     * @value account Indicates an account is being referenced.
     * @value application Indicates an application is being referenced.
     * @value customer Indicates a customer is being referenced.
     * @value self Indicates that the account being referenced is the account making the API request.
     */
    type: 'account' | 'application' | 'customer' | 'self';
  } | null;
  /**
   * Type of the tax ID, such as `eu_vat`, `gb_vat` or `us_ein`. It is `unknown` for a tax ID that a buyer entered at checkout.
   */
  type: TaxIdType | 'unknown';
  /** Value of the tax ID. */
  value: string;
  /** Tax ID verification information. */
  verification: {
    /**
     * Verification status, one of `pending`, `verified`, `unverified`, or `unavailable`.
     * @remarks The format of a tax ID is checked, and it is not looked up in a government register, so this is always `unavailable`. Check that a tax ID is the customer's yourself where you have to.
     * @value pending The tax ID is being looked up.
     * @value unavailable The tax ID has not been looked up.
     * @value unverified The tax ID was looked up and not found.
     * @value verified The tax ID was looked up and found.
     */
    status: 'pending' | 'unavailable' | 'unverified' | 'verified';
    /** Verified address. */
    verified_address: string | null;
    /** Verified name. */
    verified_name: string | null;
  } | null;
}

/**
 * Deleted tax ID response object.
 */
export interface TaxIdDeleted {
  /** Unique identifier for the object. */
  id: string;
  /** String representing the object's type. */
  object: 'tax_id';
  /** Always true for a deleted object. */
  deleted: true;
}
