import type {
  Attribute,
  DocPage,
  LeftContentBlock,
  ParityList,
  RightContentBlock,
} from './data';
import {
  PARITY_STATUS_LABELS,
  ParityChecked,
  ParityCoverage,
  ParityEndpointNote,
} from './parity';

/** The Markdown language of a code tab. Tabs not listed here are JavaScript. */
const CODE_LANGUAGES: Record<string, string> = {
  curl: 'bash',
  python: 'python',
  php: 'php',
};

export interface MarkdownOptions {
  includeAllCodeTabs?: boolean;
  preferredCodeTab?: string;
  /**
   * What Stripe offers outside its API, for the page that lists it. The
   * docs app fetches that list when it is shown, so it is given here only
   * where the Markdown is written out in full.
   */
  productParity?: ParityList;
}

export function GeneratePagesMarkdown(
  title: string,
  description: string,
  pages: DocPage[],
  options: MarkdownOptions = {}
): string {
  if (pages.length === 1) {
    return GeneratePageMarkdown(pages[0], options);
  }

  let markdown = `# ${title}\n\n${HtmlToText(description)}\n\n`;
  for (const page of pages) {
    markdown += GeneratePageMarkdown(page, options).replace(/^# /, '## ');
    markdown += '\n';
  }

  return markdown.trimEnd() + '\n';
}

export function GeneratePageMarkdown(
  page: DocPage,
  options: MarkdownOptions = {}
): string {
  let markdown = `# ${page.title}\n\n`;
  markdown += `${HtmlToText(page.description)}\n\n`;

  if (page.endpoints && page.endpoints.length > 0) {
    markdown += '## Endpoints\n\n';
    for (const endpoint of page.endpoints) {
      const label = endpoint.title ? `${endpoint.title}: ` : '';
      markdown += `- ${label}${endpoint.method} ${endpoint.path}\n`;
    }
    markdown += '\n';
  }

  if (page.events && page.events.length > 0) {
    markdown += '## Events\n\n';
    for (const event of page.events) {
      markdown += `- \`${event.name}\`\n  ${HtmlToText(event.description)}\n\n`;
    }
  }

  for (const section of page.sections) {
    for (const block of section.left) {
      markdown += LeftBlockToMarkdown(block, options);
    }
    for (const block of section.right ?? []) {
      markdown += RightBlockToMarkdown(block, options);
    }
  }

  return markdown.trimEnd() + '\n';
}

function LeftBlockToMarkdown(
  block: LeftContentBlock,
  options: MarkdownOptions
): string {
  switch (block.type) {
    case 'heading': {
      const prefix = block.level === 2 ? '##' : '###';
      return `${prefix} ${block.text}\n\n`;
    }
    case 'paragraph':
      return `${HtmlToText(block.text)}\n\n`;
    case 'list': {
      let markdown = '';
      for (const item of block.items) {
        markdown += `- ${HtmlToText(item.text)}\n`;
      }
      return markdown + '\n';
    }
    case 'callout':
      return `> **${block.title.trim()}** ${HtmlToText(block.text)}\n\n`;
    case 'attributes': {
      const isParameters = block.parameters ?? false;
      let markdown = '';
      for (const attribute of block.attributes) {
        markdown += AttributeToMarkdown(attribute, 0, '', isParameters);
      }
      if (block.moreAttributes && block.moreAttributes.length > 0) {
        markdown += '### More attributes\n\n';
        for (const attribute of block.moreAttributes) {
          markdown += AttributeToMarkdown(attribute, 0, '', isParameters);
        }
      }
      return markdown;
    }
    case 'parity':
      return ParityToMarkdown(block.parity);
    case 'product-parity':
      return options.productParity
        ? ProductParityToMarkdown(options.productParity)
        : 'The list is long, and is given in full in the Markdown of this page: add `.md` to its address.\n\n';
  }
}

/** The features outside the API, a table for each group of them. */
function ProductParityToMarkdown(parity: ParityList): string {
  let markdown = '';
  if (parity.capabilities?.length) {
    markdown +=
      '### What Zoneless would have to build\n\nA feature Zoneless lacks names what it needs in the last column of its table.\n\n| Capability | ID | Features that need it | That need nothing else | What it is |\n| --- | --- | --- | --- | --- |\n';
    for (const each of parity.capabilities) {
      markdown += `| ${each.name} | \`${each.id}\` | ${each.needed} | ${each.alone} | ${each.description} |\n`;
    }
    markdown += '\n';
  }
  for (const area of parity.areas) {
    markdown += `### ${area.name}\n\n${area.description}\n\n`;
    for (const group of area.features) {
      markdown += `#### ${group.name}\n\n| ID | Feature | Status | Zoneless | Needs |\n| --- | --- | --- | --- | --- |\n`;
      for (const item of group.items ?? []) {
        markdown += `| \`${item.id}\` | ${item.name} | ${
          PARITY_STATUS_LABELS[item.status]
        } | ${item.note ?? ''} | ${(item.needs ?? []).join(', ')} |\n`;
      }
      markdown += '\n';
    }
  }
  return markdown;
}

/** A table of features for each area, then the endpoints Zoneless lacks. */
function ParityToMarkdown(parity: ParityList): string {
  let markdown = '';
  if (parity.score) {
    const { percent, endpoints, parameters, checked } = parity.score;
    markdown += `## Score\n\n${percent}% of Stripe's API. Zoneless has ${endpoints.have} of Stripe's ${endpoints.of} endpoints, counting those that do not apply to it. Those take ${parameters.have} of Stripe's ${parameters.of} parameters, and ${checked.have} of them have been checked against Stripe.\n\n`;
  }
  for (const area of parity.areas) {
    markdown += `## ${area.name}\n\n${area.description}\n\n`;
    markdown +=
      '| Feature | Status | Endpoints | Note |\n| --- | --- | --- | --- |\n';
    for (const feature of area.features) {
      markdown += `| ${feature.name} | ${
        PARITY_STATUS_LABELS[feature.status]
      } | ${ParityCoverage(feature)} | ${feature.note ?? ''} |\n`;
    }
    markdown += '\n';
    for (const feature of area.features) {
      const notes = feature.endpoints
        .map((endpoint) => ({ endpoint, note: ParityEndpointNote(endpoint) }))
        .filter(({ note }) => note !== '');
      const gaps = feature.gaps ?? [];
      const behaviours = feature.behaviours ?? [];
      if (
        feature.status === 'not_applicable' ||
        notes.length + gaps.length + behaviours.length === 0
      ) {
        continue;
      }
      markdown += `### ${feature.name}\n\n`;
      if (behaviours.length > 0) {
        markdown += `Behaviour checked against Stripe's test mode on ${ParityChecked(
          feature
        )}:\n\n`;
      }
      for (const { subject, name, state } of behaviours) {
        markdown += `- ${
          state === 'verified'
            ? 'Matches Stripe'
            : 'Stripe does this and Zoneless does not yet'
        }: ${subject} ${name}.\n`;
      }
      for (const { text, reason } of gaps) {
        markdown += `- Not carried out yet: ${text} No test checks this against Stripe: ${parity.gapReasons?.[reason]}\n`;
      }
      for (const { endpoint, note } of notes) {
        const Names = (label: string, names: string[] = []) =>
          names.length === 0
            ? ''
            : `. ${label}: ${names.map((name) => `\`${name}\``).join(', ')}`;
        markdown += `- \`${endpoint.method} ${endpoint.path}\`: ${note}${Names(
          'Checked against Stripe',
          endpoint.checkedParameters
        )}${Names('Left out', endpoint.missingParameters)}\n`;
      }
      markdown += '\n';
    }
  }
  return markdown;
}

function RightBlockToMarkdown(
  block: RightContentBlock,
  options: MarkdownOptions
): string {
  switch (block.type) {
    case 'code': {
      const tabs = options.includeAllCodeTabs
        ? block.tabs
        : [
            block.tabs.find((tab) => tab.id === options.preferredCodeTab) ??
              block.tabs[0],
          ].filter((tab) => tab !== undefined);

      let markdown = '';
      for (const tab of tabs) {
        if (options.includeAllCodeTabs && block.tabs.length > 1) {
          markdown += `### ${block.title ? `${block.title} — ` : ''}${
            tab.label
          }\n\n`;
        } else if (block.title) {
          markdown += `### ${block.title}\n\n`;
        }
        const language = tab.language ?? CODE_LANGUAGES[tab.id] ?? 'javascript';
        markdown += `\`\`\`${language}\n${tab.code}\n\`\`\`\n\n`;
      }
      return markdown;
    }
    case 'object':
      return `### ${block.title}\n\n\`\`\`json\n${block.code}\n\`\`\`\n\n`;
    case 'image':
      return `![${block.alt}](${block.src})\n\n`;
  }
}

/**
 * `required`, or when it is: `required unless price_data is provided`. Only a
 * parameter is called optional; a field of a response is neither.
 */
function RequiredQualifier(
  attribute: Attribute,
  isParameter: boolean
): string[] {
  if (attribute.requiredText) {
    const text = attribute.requiredText;
    return [text.charAt(0).toLowerCase() + text.slice(1)];
  }
  if (attribute.required) {
    return ['required'];
  }
  return isParameter ? ['optional'] : [];
}

function AttributeToMarkdown(
  attribute: Attribute,
  depth: number,
  parentPath: string,
  isParameter: boolean
): string {
  const indent = '  '.repeat(depth);
  const fullName = parentPath
    ? `${parentPath}.${attribute.name}`
    : attribute.name;
  const qualifiers = [
    ...(attribute.nullable ? ['nullable'] : []),
    attribute.type,
    ...RequiredQualifier(attribute, isParameter),
  ];

  let markdown = `${indent}- \`${fullName}\` (${qualifiers.join(', ')})\n`;
  markdown += `${indent}  ${HtmlToText(attribute.description)}\n\n`;

  if (attribute.enumNote) {
    markdown += `${indent}  ${HtmlToText(attribute.enumNote)}\n\n`;
  }

  if (attribute.enumValues && attribute.enumValues.length > 0) {
    markdown += `${indent}  Possible enum values:\n`;
    for (const enumValue of attribute.enumValues) {
      const value = typeof enumValue === 'string' ? enumValue : enumValue.value;
      const description =
        typeof enumValue === 'string' ? null : enumValue.description;
      markdown += `${indent}  - \`${value}\`\n`;
      if (description) {
        markdown += `${indent}    ${HtmlToText(description)}\n`;
      }
      markdown += '\n';
    }
  }

  for (const child of attribute.children ?? []) {
    markdown += AttributeToMarkdown(child, depth + 1, fullName, isParameter);
  }

  return markdown;
}

export function HtmlToText(html: string): string {
  let text = html;
  text = text.replace(/<a\s+href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)');
  text = text.replace(/<code>([\s\S]*?)<\/code>/g, '`$1`');
  text = text.replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**');
  text = text.replace(/<em>([\s\S]*?)<\/em>/g, '*$1*');
  text = text.replace(/<[^>]+>/g, '');
  return text.trim();
}
