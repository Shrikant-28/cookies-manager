export type SameSite = "Strict" | "Lax" | "None";

export interface CookieOptions {
  days?: number;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: SameSite;
}

export interface CookieConfig {
  encrypt?: boolean;
  encryptionKey?: string;
  defaultOptions?: CookieOptions;
}
