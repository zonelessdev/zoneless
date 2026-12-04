import { BuildSpec } from './BuildSpec';
import {
  NodeError,
  PhpError,
  PythonError,
  SDK_ERROR_DESCRIPTIONS,
  SDK_ERROR_RULES,
  SdkErrorFor,
} from './SdkErrors';

function ErrorFor(status: number, type?: string) {
  return SdkErrorFor(SDK_ERROR_RULES, { status, type });
}

describe('The error an SDK raises for a response', () => {
  it('is told by the status before the type of the error', () => {
    expect(ErrorFor(401, 'invalid_request_error')).toBe('Authentication');
    expect(ErrorFor(403, 'permission_denied')).toBe('Permission');
    expect(ErrorFor(429, 'rate_limit_error')).toBe('RateLimit');
  });

  it('is told by the type of the error where the status does not say', () => {
    expect(ErrorFor(402, 'invalid_request_error')).toBe('InvalidRequest');
    expect(ErrorFor(422, 'validation_error')).toBe('InvalidRequest');
    expect(ErrorFor(409, 'idempotency_error')).toBe('Idempotency');
    expect(ErrorFor(400, 'idempotency_error')).toBe('Idempotency');
  });

  it('is an invalid request for any other 400 or 404', () => {
    expect(ErrorFor(400)).toBe('InvalidRequest');
    expect(ErrorFor(404, 'resource_missing')).toBe('InvalidRequest');
  });

  it('is an error of the API for a response no rule matches', () => {
    expect(ErrorFor(500, 'api_error')).toBe('API');
    expect(ErrorFor(409, 'conflict')).toBe('API');
    expect(ErrorFor(503)).toBe('API');
  });

  it('has rules that each go by a status or a type', () => {
    for (const rule of SDK_ERROR_RULES.rules) {
      expect(rule.status ?? rule.type).toBeDefined();
      expect(SDK_ERROR_DESCRIPTIONS[rule.error]).toEqual(expect.any(String));
    }
  });

  it('is carried by the spec, for each SDK to be generated from', () => {
    expect(BuildSpec()['x-zoneless-errors']).toEqual(SDK_ERROR_RULES);
  });

  it('has the name each SDK gives its class', () => {
    expect(NodeError('InvalidRequest')).toBe('ZonelessInvalidRequestError');
    expect(PythonError('InvalidRequest')).toBe('InvalidRequestError');
    expect(PhpError('InvalidRequest')).toBe('InvalidRequestException');
    expect(NodeError('API')).toBe('ZonelessAPIError');
    expect(PythonError('API')).toBe('APIError');
    expect(PhpError('API')).toBe('UnknownApiErrorException');
  });
});
