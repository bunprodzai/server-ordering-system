import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    flash(type: string): string[];
    flash(type: string, message: string | string[]): void;
  }
}