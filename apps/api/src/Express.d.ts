import { AuthenticatedUser } from '@zoneless/shared-types';

declare global {
  namespace Express {
    interface Request {
      user: AuthenticatedUser;
    }
  }
}
