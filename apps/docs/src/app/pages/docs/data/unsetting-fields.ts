import { GUIDE_EXAMPLES } from './generated/guide-examples';
import { DocPage } from './types';

export const UNSETTING_FIELDS_PAGE: DocPage = {
  id: 'unsetting-fields',
  title: 'Unsetting Fields',
  description:
    'An update changes the fields it names and leaves the others as they are. To unset a field, give it an empty value.',
  sections: [
    {
      left: [
        {
          type: 'paragraph',
          text: 'To unset a field, send it as an empty string. The field is then <code>null</code> on the object. This is the same in a form-encoded body, where it is written <code>description=</code>, and in a JSON body. In a JSON body, <code>null</code> does the same as an empty string.',
          html: true,
        },
        {
          type: 'paragraph',
          text: 'The API reference marks a parameter that can be unset as <code>nullable</code>, or says in its description that it takes an empty string. Where a parameter cannot be unset and does not take an empty value, such as the <code>name</code> of a product, the request is refused with an <code>invalid_request_error</code> that names the parameter.',
          html: true,
        },
        { type: 'heading', level: 2, text: 'Nested fields and lists' },
        {
          type: 'paragraph',
          text: 'A field inside another is unset in the same way, as in <code>address[line2]=</code>. Unsetting the field that holds it, as in <code>address=</code>, unsets all of it. Unsetting a list that cannot be <code>null</code>, such as the <code>images</code> of a product, empties it.',
          html: true,
        },
        { type: 'heading', level: 2, text: 'Metadata' },
        {
          type: 'paragraph',
          text: 'An update merges <code>metadata</code> into what the object has. A key that the request names is set, and the other keys are kept. To remove a key, give it an empty value, as in <code>metadata[tier]=</code>. To remove every key, give <code>metadata</code> itself an empty value.',
          html: true,
        },
        { type: 'heading', level: 2, text: 'In the SDKs' },
        {
          type: 'paragraph',
          text: 'Pass an empty string as the value of the parameter. This works in every SDK.',
        },
      ],
      right: [
        {
          type: 'code',
          title: 'Unsetting a field',
          tabs: GUIDE_EXAMPLES['unset-field'],
        },
      ],
    },
  ],
};
