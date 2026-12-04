import { sign, verify, JwtPayload, SignOptions } from 'jsonwebtoken';

export function SignToken(
  payload: object,
  secret: string,
  expiresIn: SignOptions['expiresIn'] = '7d'
): string {
  return sign(payload, secret, { expiresIn });
}

export function VerifyToken(
  token: string,
  secret: string
): string | JwtPayload {
  return verify(token, secret);
}
