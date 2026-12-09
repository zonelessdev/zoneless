import type { CodeTab } from '../../../components/code-snippet/code-snippet';

// ============================================
// Sidebar Types
// ============================================
export interface DocSection {
  id: string;
  title: string;
  children?: DocSubSection[];
}

export interface DocSubSection {
  id: string;
  title: string;
  children?: DocItem[];
}

export interface DocItem {
  id: string;
  title: string;
}

// ============================================
// Page Content Types
// ============================================
export interface DocPage {
  id: string;
  title: string;
  description: string;
  stripeDocsUrl?: string;
  endpoints?: EndpointSummary[];
  /** Events shown in the overview panel Events tab (object pages). */
  events?: Attribute[];
  sections: DocPageSection[];
}

export interface EndpointSummary {
  method: 'GET' | 'POST' | 'DELETE';
  path: string;
  /** Human-readable title (e.g. "Create a subscription") shown on object overview panels. */
  title?: string;
  /** Target page id within the same resource group (e.g. "create"). */
  pageId?: string;
}

export interface DocPageSection {
  id?: string;
  left: LeftContentBlock[];
  right?: RightContentBlock[];
}

// ============================================
// Left Column Content Blocks
// ============================================
export type LeftContentBlock =
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | CalloutBlock
  | AttributesBlock
  | ParityBlock
  | ProductParityBlock;

export interface HeadingBlock {
  type: 'heading';
  level: 2 | 3;
  text: string;
}

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
  html?: boolean;
}

export interface ListBlock {
  type: 'list';
  items: ListItem[];
}

export interface ListItem {
  text: string;
  html?: boolean;
}

export interface CalloutBlock {
  type: 'callout';
  variant: 'info' | 'warning';
  title: string;
  text: string;
  html?: boolean;
}

export interface EnumValue {
  value: string;
  description?: string;
}

// A hover tooltip shown next to an attribute's type (e.g. "Expandable").
// `content` supports HTML so it can include links and inline <code>.
export interface AttributeTooltip {
  label: string;
  content: string;
}

export interface Attribute {
  name: string;
  type: string;
  description: string;
  nullable?: boolean;
  required?: boolean;
  requiredText?: string;
  expandable?: boolean;
  tooltip?: AttributeTooltip;
  enumValues?: (string | EnumValue)[];
  enumNote?: string;
  children?: Attribute[];
}

export interface AttributesBlock {
  type: 'attributes';
  title?: string;
  /** True for the parameters of a request, which are optional unless marked required. */
  parameters?: boolean;
  attributes: Attribute[];
  moreAttributes?: Attribute[];
}

/**
 * How much of a Stripe feature Zoneless has: all of its endpoints, some of
 * them, none, or none because it belongs to what Zoneless does not offer.
 */
export type ParityStatus =
  | 'supported'
  | 'partial'
  | 'missing'
  | 'not_applicable';

export interface ParityEndpoint {
  method: 'GET' | 'POST' | 'DELETE';
  path: string;
  supported: boolean;
  /** The parameters Stripe's takes that Zoneless's does not. */
  missingParameters?: string[];
  /** How many of the parameters Stripe's takes Zoneless's takes too. */
  parameters?: number;
  /** True when a test that passes against Stripe has called it. */
  checked?: boolean;
  /** The parameters such a test has given it. */
  checkedParameters?: string[];
}

/** Something a test checks against Stripe's test mode and against Zoneless. */
export interface ParityBehaviour {
  /** The situation: `An invoice item created for a draft invoice`. */
  subject: string;
  /** What is checked of it: `leaves the invoice a draft`. */
  name: string;
  /** `verified`: Zoneless does as Stripe does. `gap`: it does not do so yet. */
  state: 'verified' | 'gap';
  /** The day the test last passed against Stripe. */
  checked: string;
}

/** What a feature does not carry out, where no test can show it. */
export interface ParityGap {
  text: string;
  /** Why it is a sentence and not a test: a key of `gapReasons`. */
  reason: string;
}

export interface ParityFeature {
  name: string;
  status: ParityStatus;
  note?: string;
  /** What its endpoints take or return that is not carried out. */
  gaps?: ParityGap[];
  behaviours?: ParityBehaviour[];
  /** The features of a group, where the row is a group of them. */
  items?: ParityItem[];
  endpoints: ParityEndpoint[];
}

export interface ParityArea {
  name: string;
  description: string;
  features: ParityFeature[];
}

/** `have` of `of`: a part of the score. */
export interface ParityCount {
  have: number;
  of: number;
}

/**
 * How close Zoneless is to Stripe's API, as one number. Each endpoint of
 * Stripe counts the same, those that do not apply too: nothing if Zoneless
 * lacks it, and otherwise half for the share of Stripe's parameters it takes
 * and half for the share of those a test has checked against Stripe.
 */
export interface ParityScore {
  percent: number;
  endpoints: ParityCount;
  parameters: ParityCount;
  checked: ParityCount;
}

/** A list of features by area, counted by status. */
export interface ParityList {
  /** Only a list that is worked out from the two APIs has one. */
  score?: ParityScore;
  /** The reasons a gap can have, each as a sentence. */
  gapReasons?: Record<string, string>;
  /** What would have to be built, for a list whose features name it. */
  capabilities?: ParityCapability[];
  totals: Record<ParityStatus, number>;
  areas: ParityArea[];
}

/** The features of Stripe's API, with the score worked out from them. */
export interface Parity extends ParityList {
  /** The version of Stripe's API the comparison was made with. */
  stripeVersion: string;
  score: ParityScore;
}

/** Every feature of Stripe's API and whether Zoneless has it, across the page. */
export interface ParityBlock {
  type: 'parity';
  parity: ParityList;
}

/**
 * What Stripe offers outside its API and what Zoneless has of it, across the
 * page. The list is long, so the page fetches it when it is shown.
 */
export interface ProductParityBlock {
  type: 'product-parity';
}

/**
 * Something Stripe offers outside its API: what a person does or sees in a
 * dashboard, on a hosted page or in an email. Its status is given by hand,
 * since no spec lists these.
 */
export interface ParityItem {
  /**
   * What an issue, a pull request or a test calls the feature, as in
   * `invoicing.invoice-editor.draft-an-invoice`. It does not change when the
   * name does.
   */
  id: string;
  name: string;
  status: ParityStatus;
  /** What it lets someone do. */
  description?: string;
  /** What Zoneless has of it, or lacks. */
  note?: string;
  /** The path of the page of Stripe's documentation that describes it. */
  docs?: string;
  /**
   * The capabilities Zoneless would have to build for the feature to work,
   * the most essential first: the `id` of each. Only a feature Zoneless
   * lacks, or has part of, names any.
   */
  needs?: string[];
}

/**
 * Something Zoneless would have to build that many features wait on, such
 * as sending email.
 */
export interface ProductCapability {
  id: string;
  name: string;
  description: string;
}

/** A capability, and how many of the features Zoneless lacks need it. */
export interface ParityCapability extends ProductCapability {
  /** The features that need it. */
  needed: number;
  /** Those of them that need nothing else. */
  alone: number;
}

/** Features that belong together, such as those of the invoice editor. */
export interface ProductGroup {
  name: string;
  features: ParityItem[];
}

export interface ProductArea {
  name: string;
  description: string;
  groups: ProductGroup[];
}

// ============================================
// Right Column Content Blocks
// ============================================
export type RightContentBlock = CodeBlock | ObjectBlock | ImageBlock;

export interface CodeBlock {
  type: 'code';
  title?: string;
  endpoint?: { method: 'GET' | 'POST' | 'DELETE'; path: string };
  tabs: CodeTab[];
}

export interface ObjectBlock {
  type: 'object';
  title: string;
  code: string;
}

/** Screenshot or diagram in the right column. */
export interface ImageBlock {
  type: 'image';
  /** Public path, e.g. `/assets/images/screenshots/quickstart-1.webp` */
  src: string;
  alt: string;
  caption?: string;
  /**
   * When true, shows a dashed placeholder with the target `src` path
   * instead of loading the image. Set to false (or omit) once the file exists.
   */
  placeholder?: boolean;
}
