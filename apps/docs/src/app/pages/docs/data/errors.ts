import { SDK_ERRORS } from './generated/sdk-errors';
import { DocPage } from './types';

const ERROR_RESPONSE_JSON = `{
  "error": {
    "message": "Account not found",
    "type": "resource_missing",
    "request_id": "req_z_abc123"
  }
}`;

export const ERRORS_PAGE: DocPage = {
  id: 'errors',
  title: 'Errors',
  description:
    'Zoneless uses conventional HTTP response codes to indicate the success or failure of an API request. Codes in the 2xx range indicate success. Codes in the 4xx range indicate an error given the information provided (e.g., a required parameter was omitted, authentication failed, etc.). Codes in the 5xx range indicate an error with the Zoneless server.',
  sections: [
    {
      left: [
        {
          type: 'paragraph',
          text: 'All errors return a JSON object with an <code>error</code> key containing <code>message</code> and <code>type</code> fields. Some errors also have a <code>code</code>, a short name for what went wrong that code can check, such as <code>charge_already_captured</code>. In production, a <code>request_id</code> is also included for tracing.',
          html: true,
        },
        { type: 'heading', level: 2, text: 'Attributes' },
        {
          type: 'attributes',
          attributes: [
            {
              name: 'message',
              type: 'string',
              description:
                'A human-readable message providing more details about the error.',
            },
            {
              name: 'type',
              type: 'enum',
              description: 'The type of error returned.',
              enumValues: [
                {
                  value: 'api_error',
                  description:
                    'Covers any other type of problem (e.g., a temporary problem with the server) and is uncommon.',
                },
                {
                  value: 'authentication_error',
                  description:
                    'Failure to properly authenticate in the request.',
                },
                {
                  value: 'idempotency_error',
                  description:
                    'The idempotency key was reused on a request that is still processing, or was used with different parameters.',
                },
                {
                  value: 'invalid_request_error',
                  description:
                    'The request has invalid parameters or cannot be otherwise served.',
                },
                {
                  value: 'rate_limit_error',
                  description: 'Too many requests hit the API too quickly.',
                },
                {
                  value: 'permission_denied',
                  description:
                    'The API key does not have permission to perform the requested action (e.g., a connected account accessing a platform-only endpoint).',
                },
                {
                  value: 'resource_missing',
                  description: 'The requested resource does not exist.',
                },
                {
                  value: 'validation_error',
                  description: 'A request body field failed schema validation.',
                },
                {
                  value: 'conflict',
                  description:
                    'The request conflicts with another request or the current state of a resource (e.g., creating a duplicate resource).',
                },
              ],
            },
            {
              name: 'request_id',
              type: 'string',
              nullable: true,
              description:
                'A unique identifier for the request, useful for debugging. Only included in production environments.',
            },
          ],
        },
      ],
      right: [
        {
          type: 'object',
          title: 'The error object',
          code: ERROR_RESPONSE_JSON,
        },
      ],
    },
    {
      left: [
        { type: 'heading', level: 2, text: 'HTTP Status Code Summary' },
        {
          type: 'attributes',
          attributes: [
            {
              name: '200 - OK',
              type: 'status',
              description: 'Everything worked as expected.',
            },
            {
              name: '400 - Bad Request',
              type: 'status',
              description:
                'The request was unacceptable, often due to a missing or invalid parameter.',
            },
            {
              name: '401 - Unauthorized',
              type: 'status',
              description: 'No valid API key provided.',
            },
            {
              name: '403 - Forbidden',
              type: 'status',
              description:
                "The API key doesn't have permissions to perform the request.",
            },
            {
              name: '404 - Not Found',
              type: 'status',
              description: "The requested resource doesn't exist.",
            },
            {
              name: '409 - Conflict',
              type: 'status',
              description:
                'The request conflicts with another request (perhaps due to using the same idempotency key, or creating a duplicate resource).',
            },
            {
              name: '410 - Gone',
              type: 'status',
              description:
                'The requested resource is no longer available (e.g., an account link that has already been used).',
            },
            {
              name: '429 - Too Many Requests',
              type: 'status',
              description:
                'Too many requests hit the API too quickly. We recommend an exponential backoff of your requests.',
            },
            {
              name: '500 - Server Error',
              type: 'status',
              description: 'Something went wrong on the server.',
            },
          ],
        },
      ],
    },
    {
      left: [
        { type: 'heading', level: 2, text: 'Error Types' },
        {
          type: 'attributes',
          attributes: [
            {
              name: 'api_error',
              type: 'type',
              description:
                'Covers any other type of problem (e.g., a temporary problem with the server) and is uncommon.',
            },
            {
              name: 'authentication_error',
              type: 'type',
              description:
                'Failure to properly authenticate in the request. Check that you are providing a valid API key via the <code>x-api-key</code> header or <code>Authorization: Bearer</code> header.',
            },
            {
              name: 'idempotency_error',
              type: 'type',
              description:
                'Occurs when an <code>Idempotency-Key</code> is reused on a request that is still processing, or was previously used with different parameters.',
            },
            {
              name: 'invalid_request_error',
              type: 'type',
              description:
                'The request has invalid parameters, invalid JSON, or cannot be otherwise served.',
            },
            {
              name: 'permission_denied',
              type: 'type',
              description:
                'The API key does not have permission to perform the requested action (e.g., a connected account accessing a platform-only endpoint).',
            },
            {
              name: 'rate_limit_error',
              type: 'type',
              description:
                'Too many requests hit the API too quickly. The response includes <code>Retry-After</code>, <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Remaining</code>, and <code>X-RateLimit-Reset</code> headers.',
            },
            {
              name: 'resource_missing',
              type: 'type',
              description:
                'The requested resource does not exist. Check that the ID you provided is correct and that the resource belongs to your platform.',
            },
            {
              name: 'validation_error',
              type: 'type',
              description:
                'A request body field failed schema validation. The <code>message</code> will include the field path and reason (e.g., <code>email: Invalid email</code>).',
            },
            {
              name: 'conflict',
              type: 'type',
              description:
                'The request conflicts with another request or the current state of a resource (e.g., creating a duplicate resource).',
            },
          ],
        },
      ],
    },
    {
      left: [
        { type: 'heading', level: 2, text: 'Handling errors' },
        {
          type: 'paragraph',
          text: 'Each SDK raises an error for a request that fails, and the class of the error says what went wrong. An SDK works through the classes below in order and raises the first that fits the response. They are named here as the Node.js SDK names them.',
        },
        { type: 'attributes', attributes: SDK_ERRORS },
        {
          type: 'paragraph',
          text: 'A request that never reached the API raises <code>ZonelessConnectionError</code>, which is <code>zoneless.APIConnectionError</code> in Python and <code>\\Zoneless\\Exception\\ApiConnectionException</code> in PHP. In Node.js, all of them extend <code>ZonelessError</code>, and an error has the <code>statusCode</code> and <code>requestId</code> of the response, and the type the API returned as <code>rawType</code>.',
          html: true,
        },
      ],
      right: [
        {
          type: 'code',
          title: 'Handling errors',
          tabs: [
            {
              id: 'curl',
              label: 'cURL',
              code: `# Errors return a JSON body with an "error" key
curl https://api.zoneless.com/v1/accounts/acct_z_invalid \\
  -H "x-api-key: sk_live_z_YOUR_API_KEY"

# 404 response:
# {
#   "error": {
#     "message": "Account not found",
#     "type": "resource_missing"
#   }
# }`,
            },
            {
              id: 'node',
              label: 'Node.js',
              code: `import { Zoneless } from '@zoneless/node';
const zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');

try {
  const account = await zoneless.accounts.retrieve('acct_z_invalid');
} catch (error) {
  if (error instanceof Zoneless.errors.ZonelessInvalidRequestError) {
    console.log(error.statusCode); // 404
    console.log(error.rawType);    // "resource_missing"
    console.log(error.message);    // "Account not found"
  } else {
    throw error;
  }
}`,
            },
            {
              id: 'python',
              label: 'Python',
              code: `import zoneless
from zoneless import ZonelessClient

client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")

try:
  account = client.v1.accounts.retrieve("acct_z_invalid")
except zoneless.InvalidRequestError as error:
  print(error.http_status)    # 404
  print(error.error["type"])  # "resource_missing"
  print(error.user_message)   # "Account not found"`,
            },
            {
              id: 'php',
              label: 'PHP',
              code: `$zoneless = new \\Zoneless\\ZonelessClient([
  'api_key' => 'sk_live_z_YOUR_API_KEY',
  'api_base' => 'https://api.zoneless.com',
]);

try {
  $account = $zoneless->accounts->retrieve('acct_z_invalid');
} catch (\\Zoneless\\Exception\\InvalidRequestException $error) {
  echo $error->getHttpStatus();   // 404
  echo $error->getError()->type;  // "resource_missing"
  echo $error->getMessage();      // "Account not found"
}`,
            },
          ],
        },
      ],
    },
  ],
};
