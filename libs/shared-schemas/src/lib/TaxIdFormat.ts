import type { TaxIdType } from '@zoneless/shared-types';

interface TaxIdFormat {
  /** A value of the type, written as one is kept. */
  example: string;
  /** What a value is once its spaces and punctuation are taken out. */
  pattern: RegExp;
  /** How the groups of the pattern are written. Left out, as they are. */
  layout?: string;
}

/** A VAT number of the United Kingdom, after its prefix. */
const UK_VAT = String.raw`(\d{9}|\d{12}|GD\d{3}|HA\d{3})`;

/**
 * A VAT number of each country, by the prefix it starts with: `EL` is Greece,
 * and `XI` is Northern Ireland.
 */
const EU_VAT: Record<string, string> = {
  AT: String.raw`U\d{8}`,
  BE: String.raw`[01]\d{9}`,
  BG: String.raw`\d{9,10}`,
  CY: String.raw`\d{8}[A-Z]`,
  CZ: String.raw`\d{8,10}`,
  DE: String.raw`\d{9}`,
  DK: String.raw`\d{8}`,
  EE: String.raw`\d{9}`,
  EL: String.raw`\d{9}`,
  ES: String.raw`([A-Z]\d{7}[A-Z\d]|\d{8}[A-Z])`,
  FI: String.raw`\d{8}`,
  FR: String.raw`[A-Z\d]{2}\d{9}`,
  GB: UK_VAT,
  HR: String.raw`\d{11}`,
  HU: String.raw`\d{8}`,
  IE: String.raw`\d[A-Z\d]\d{5}[A-Z]{1,2}`,
  IT: String.raw`\d{11}`,
  LT: String.raw`(\d{9}|\d{12})`,
  LU: String.raw`\d{8}`,
  LV: String.raw`\d{11}`,
  MT: String.raw`\d{8}`,
  NL: String.raw`\d{9}B\d{2}`,
  PL: String.raw`\d{10}`,
  PT: String.raw`\d{9}`,
  RO: String.raw`\d{2,10}`,
  SE: String.raw`\d{12}`,
  SI: String.raw`\d{8}`,
  SK: String.raw`\d{10}`,
  XI: UK_VAT,
};

const EU_VAT_PATTERN = new RegExp(
  `^(${Object.entries(EU_VAT)
    .map(([prefix, rest]) => `${prefix}(${rest})`)
    .join('|')})$`
);

/** The country of a VAT number whose prefix is not the code of its country. */
const VAT_COUNTRIES: Record<string, string> = { EL: 'GR', XI: 'GB' };

/**
 * The format Stripe holds each type of tax ID to, found by trying values
 * against its test mode where its documentation gives an example alone. It
 * says nothing of whether a tax ID exists, and check digits are not checked.
 */
export const TAX_ID_FORMATS: Record<TaxIdType, TaxIdFormat> = {
  ad_nrt: {
    example: 'K-473916-M',
    pattern: /^([A-Z])(\d{6})([A-Z])$/,
    layout: '$1-$2-$3',
  },
  ae_trn: {
    example: '473916825747391',
    pattern: /^\d{15}$/,
  },
  al_tin: {
    example: 'K47391682M',
    pattern: /^[A-Z]\d{8}[A-Z]$/,
  },
  am_tin: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  ao_tin: {
    example: '5473916825',
    pattern: /^5\d{9}$/,
  },
  ar_cuit: {
    example: '47-3916825-74',
    pattern: /^(\d{2})(\d{7})(\d{2})$/,
    layout: '$1-$2-$3',
  },
  au_abn: {
    example: '47391682574',
    pattern: /^\d{11}$/,
  },
  au_acn: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  au_arn: {
    example: '473916825747',
    pattern: /^\d{12}$/,
  },
  au_wpn: {
    example: '00473916825',
    pattern: /^00\d{9}$/,
  },
  aw_tin: {
    example: '47391682',
    pattern: /^\d{7,8}$/,
  },
  az_tin: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  ba_tin: {
    example: '473916825747',
    pattern: /^\d{12}$/,
  },
  bb_tin: {
    example: '1473916825473',
    pattern: /^1\d{12}$/,
  },
  bd_bin: {
    example: '473916825-7473',
    pattern: /^(\d{9})(\d{4})$/,
    layout: '$1-$2',
  },
  bf_ifu: {
    example: '47391682K',
    pattern: /^\d{8}[A-Z]$/,
  },
  bg_uic: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  bh_vat: {
    example: '473916825747391',
    pattern: /^\d{15}$/,
  },
  bj_ifu: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  bo_tin: {
    example: '473916825',
    pattern: /^\d{9,12}$/,
  },
  br_cnpj: {
    example: '47.391.682/5473-91',
    pattern: /^([A-Z\d]{2})([A-Z\d]{3})([A-Z\d]{3})([A-Z\d]{4})(\d{2})$/,
    layout: '$1.$2.$3/$4-$5',
  },
  br_cpf: {
    example: '473.916.825-74',
    pattern: /^(\d{3})(\d{3})(\d{3})(\d{2})$/,
    layout: '$1.$2.$3-$4',
  },
  bs_tin: {
    example: '473.916.825',
    pattern: /^(\d{3})(\d{3})(\d{3})$/,
    layout: '$1.$2.$3',
  },
  bw_vat: {
    example: 'BW47391682547001682',
    pattern: /^[A-Z][A-Z\d]\d{11}00\d{4}$/,
  },
  by_tin: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  ca_bn: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  ca_gst_hst: {
    example: '473916825RT7473',
    pattern: /^\d{9}RT\d{4}$/,
  },
  ca_pst_bc: {
    example: 'PST-4739-1682',
    pattern: /^PST(\d{4})(\d{4})$/,
    layout: 'PST-$1-$2',
  },
  ca_pst_mb: {
    example: '473916-8',
    pattern: /^(\d{6})(\d)$/,
    layout: '$1-$2',
  },
  ca_pst_sk: {
    example: '4739168',
    pattern: /^\d{7}$/,
  },
  ca_qst: {
    example: '4739168257TQ4739',
    pattern: /^(\d{10}|\d{9,10}TQ\d{4})$/,
  },
  cd_nif: {
    example: 'A4739168K',
    pattern: /^A\d{7}[A-Z]$/,
  },
  ch_uid: {
    example: 'CHE-473.916.825 HR',
    pattern: /^CHE(\d{3})(\d{3})(\d{3})(HR)?$/,
    layout: 'CHE-$1.$2.$3 $4',
  },
  ch_vat: {
    example: 'CHE-473.916.825 MWST',
    pattern: /^CHE(\d{3})(\d{3})(\d{3})(MWST|TVA|IVA)$/,
    layout: 'CHE-$1.$2.$3 $4',
  },
  ci_vat: {
    example: '4739168 K',
    pattern: /^(\d{7})([A-Z])$/,
    layout: '$1 $2',
  },
  cl_tin: {
    example: '47.391.682-K',
    pattern: /^(\d{1,2})(\d{3})(\d{3})([\dK])$/,
    layout: '$1.$2.$3-$4',
  },
  cm_niu: {
    example: 'K473916825473M',
    pattern: /^[A-Z]\d{12}[A-Z]$/,
  },
  cn_tin: {
    example: '473916825747391682',
    pattern: /^([A-Z\d]{15}|[A-Z\d]{18})$/,
  },
  co_nit: {
    example: '473.916.825-7',
    pattern: /^(\d{3})(\d{3})(\d{3})(\d)$/,
    layout: '$1.$2.$3-$4',
  },
  cr_tin: {
    example: '4-739-168257',
    pattern: /^(\d)(\d{3})(\d{6})$/,
    layout: '$1-$2-$3',
  },
  cv_nif: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  cz_dic: {
    example: 'CZ47391682',
    pattern: /^CZ\d{8,10}$/,
  },
  de_stn: {
    example: '4739168257',
    pattern: /^\d{10,11}$/,
  },
  do_rcn: {
    example: '473-9168257-4',
    pattern: /^(\d{3})(\d{5,7})(\d)$/,
    layout: '$1-$2-$3',
  },
  ec_ruc: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  eg_tin: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  es_cif: {
    example: 'K47391682',
    pattern: /^[A-Z\d]\d{7}[A-Z\d]$/,
  },
  et_tin: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  eu_oss_vat: {
    example: 'EU473916825',
    pattern: /^EU\d{9}$/,
  },
  eu_vat: {
    example: 'DE473916825',
    pattern: EU_VAT_PATTERN,
  },
  fo_vat: {
    example: 'FO473916',
    pattern: /^FO\d{6}$/,
  },
  fr_siren: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  fr_siret: {
    example: '47391682574739',
    pattern: /^\d{14}$/,
  },
  fr_spi: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  gb_vat: {
    example: 'GB473916825',
    pattern: new RegExp(`^(GB)?${UK_VAT}$`),
  },
  ge_vat: {
    example: '473916825',
    pattern: /^(\d{9}|\d{11})$/,
  },
  gh_tin: {
    example: 'C4739168257',
    pattern: /^C\d{10}$/,
  },
  gi_tin: {
    example: '47391',
    pattern: /^\d{5,6}$/,
  },
  gn_nif: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  hk_br: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  hr_oib: {
    example: '47391682574',
    pattern: /^\d{11}$/,
  },
  hu_tin: {
    example: '47391682-5-74',
    pattern: /^(\d{8})(\d)(\d{2})$/,
    layout: '$1-$2-$3',
  },
  ic_nif: {
    example: 'K47391682',
    pattern: /^[A-Z\d]\d{7}[A-Z\d]$/,
  },
  id_npwp: {
    example: '473.916.825.7-473.916',
    pattern: /^(\d{2,3})(\d{3})(\d{3})(\d)(\d{3})(\d{3})$/,
    layout: '$1.$2.$3.$4-$5.$6',
  },
  il_vat: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  in_gst: {
    example: '47KLMNP3916K2Z5',
    pattern: /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]{3}$/,
  },
  is_kt: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  is_vat: {
    example: '473916',
    pattern: /^\d{5,6}$/,
  },
  it_cf: {
    example: 'KLMNPQ47R39S168T',
    pattern: /^[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]$/,
  },
  jp_cn: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  jp_rn: {
    example: '47391',
    pattern: /^\d{5}$/,
  },
  jp_trn: {
    example: 'T4739168257473',
    pattern: /^T\d{13}$/,
  },
  ke_pin: {
    example: 'P473916825K',
    pattern: /^[AP]\d{9}[A-Z]$/,
  },
  kg_tin: {
    example: '47391682574739',
    pattern: /^\d{14}$/,
  },
  kh_tin: {
    example: '4739-168254739',
    pattern: /^([A-Z\d]{4})([A-Z\d]{9,10})$/,
    layout: '$1-$2',
  },
  kr_brn: {
    example: '473-91-68257',
    pattern: /^(\d{3})(\d{2})(\d{5})$/,
    layout: '$1-$2-$3',
  },
  kz_bin: {
    example: '473916825747',
    pattern: /^\d{12}$/,
  },
  la_tin: {
    example: '473916825-747',
    pattern: /^(\d{9})(\d{3})$/,
    layout: '$1-$2',
  },
  li_uid: {
    example: 'CHE473916825',
    pattern: /^CHE\d{9}$/,
  },
  li_vat: {
    example: '47391',
    pattern: /^\d{5}$/,
  },
  lk_vat: {
    example: '473916825-7473',
    pattern: /^(\d{9})(\d{4})$/,
    layout: '$1-$2',
  },
  ma_vat: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  md_cf: {
    example: 'E473916825747',
    pattern: /^[E\d]\d{12}$/,
  },
  md_vat: {
    example: '4739168',
    pattern: /^\d{7}$/,
  },
  me_pib: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  mk_vat: {
    example: 'MK4739168257473',
    pattern: /^MK\d{13}$/,
  },
  mr_nif: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  mu_vat: {
    example: 'VAT47391682',
    pattern: /^VAT\d{8}$/,
  },
  mx_rfc: {
    example: 'KLM910427QR5',
    pattern:
      /^[A-ZÑ&]{3,4}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[A-Z\d]{2}[A\d]$/,
  },
  my_frp: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  my_itn: {
    example: 'K 4739168254',
    pattern: /^([A-Z]{1,2})(\d{10,11})$/,
    layout: '$1 $2',
  },
  my_sst: {
    example: 'K47-3916-82547391',
    pattern: /^([A-Z]\d{2})(\d{4})(\d{8})$/,
    layout: '$1-$2-$3',
  },
  mz_nuit: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  ng_tin: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  no_vat: {
    example: '473916825MVA',
    pattern: /^\d{9}MVA$/,
  },
  no_voec: {
    example: '4739168',
    pattern: /^\d{7}$/,
  },
  np_pan: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  nz_bn: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  nz_gst: {
    example: '473916825',
    pattern: /^\d{8,9}$/,
  },
  om_vat: {
    example: 'OM4739168257',
    pattern: /^OM\d{10}$/,
  },
  pe_ruc: {
    example: '47391682574',
    pattern: /^\d{11}$/,
  },
  ph_tin: {
    example: '473916825747',
    pattern: /^(\d{9}|\d{12,14})$/,
  },
  pl_nip: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  pt_nif: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  py_ruc: {
    example: '47391682K',
    pattern: /^[A-Z\d]{7,10}$/,
  },
  ro_tin: {
    example: '4739168257473',
    pattern: /^\d{4,13}$/,
  },
  rs_pib: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  ru_inn: {
    example: '4739168257',
    pattern: /^(\d{10}|\d{12})$/,
  },
  ru_kpp: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  sa_vat: {
    example: '473916825747391',
    pattern: /^\d{15}$/,
  },
  sg_gst: {
    example: 'M47391682K',
    pattern: /^([FM\d][A-Z\d]\d{7}[A-Z\d]|\d{8}[A-Z])$/,
  },
  sg_uen: {
    example: '473916825K',
    pattern: /^(\d{8,9}[A-Z]|[A-Z]\d{2}[A-Z]{2}\d{4}[A-Z])$/,
  },
  si_tin: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  sm_coe: {
    example: 'SM47391',
    pattern: /^SM\d{5}$/,
  },
  sn_ninea: {
    example: '47391682K5',
    pattern: /^[A-Z\d]{9,12}$/,
  },
  sr_fin: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  sv_nit: {
    example: '4739-168257-473-9',
    pattern: /^(\d{4})(\d{6})(\d{3})(\d)$/,
    layout: '$1-$2-$3-$4',
  },
  th_vat: {
    example: '4739168257473',
    pattern: /^\d{13}$/,
  },
  tj_tin: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  tr_tin: {
    example: '4739168257',
    pattern: /^\d{10,11}$/,
  },
  tt_bir: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  tt_vat: {
    example: '473916',
    pattern: /^\d{6}$/,
  },
  tw_vat: {
    example: '47391682',
    pattern: /^\d{8}$/,
  },
  tz_vat: {
    example: '47391682K',
    pattern: /^\d{8}[A-Z]$/,
  },
  ua_vat: {
    example: '473916825',
    pattern: /^(\d{8,10}|\d{12})$/,
  },
  ug_tin: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  us_ein: {
    example: '47-3916825',
    pattern: /^(\d{2})(\d{7})$/,
    layout: '$1-$2',
  },
  uy_ruc: {
    example: '473916825747',
    pattern: /^\d{12}$/,
  },
  uz_tin: {
    example: '473916825',
    pattern: /^\d{9}$/,
  },
  uz_vat: {
    example: '473916825747',
    pattern: /^\d{12}$/,
  },
  ve_rif: {
    example: 'K-47391682-5',
    pattern: /^([A-Z])(\d{8})(\d)$/,
    layout: '$1-$2-$3',
  },
  vn_tin: {
    example: '4739168257',
    pattern: /^(\d{10}|\d{12,13})$/,
  },
  za_vat: {
    example: '4739168254',
    pattern: /^4\d{9}$/,
  },
  zm_tin: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
  zw_tin: {
    example: '4739168257',
    pattern: /^\d{10}$/,
  },
};

/**
 * A tax ID written as its type is, with its country. Spaces, punctuation and
 * case make no difference to what is taken. Gives back null for a value that
 * does not have the format of the type.
 */
export function ReadTaxId(
  type: TaxIdType,
  value: string
): { value: string; country: string } | null {
  const { pattern, layout = '$&' } = TAX_ID_FORMATS[type];
  const bare = value.toUpperCase().replace(/[^A-Z\dÑ&]/g, '');
  // An ampersand is a letter in a Mexican tax ID and punctuation in others.
  const read = [bare, bare.replace(/[Ñ&]/g, '')].find((each) =>
    pattern.test(each)
  );
  if (read === undefined) return null;

  const prefix = (type === 'eu_vat' ? read : type).slice(0, 2).toUpperCase();
  return {
    value: read.replace(pattern, layout).trim(),
    country: VAT_COUNTRIES[prefix] ?? prefix,
  };
}
