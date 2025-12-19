import { getConfig } from "./config";
import { CookieOptions } from "./types";
import { encrypt, decrypt } from "./encrypt";

export class CookieManager {
  static async set(
    name: string,
    value: string,
    options?: CookieOptions
  ) {
    const config = getConfig();
    let finalValue = value;

    if (config.encrypt && config.encryptionKey) {
      finalValue = await encrypt(value, config.encryptionKey);
    }

    const merged = { ...config.defaultOptions, ...options };
    let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(finalValue)}`;

    if (merged?.days) {
      const d = new Date();
      d.setTime(d.getTime() + merged.days * 86400000);
      cookie += `; expires=${d.toUTCString()}`;
    }

    cookie += `; path=${merged?.path ?? "/"}`;
    if (merged?.secure) cookie += "; secure";
    if (merged?.sameSite) cookie += `; samesite=${merged.sameSite}`;

    document.cookie = cookie;
  }

  static async get(name: string): Promise<string | null> {
    const config = getConfig();
    const cookies = document.cookie.split(";");

    for (let c of cookies) {
      c = c.trim();
      if (c.startsWith(`${encodeURIComponent(name)}=`)) {
        let value = decodeURIComponent(c.split("=")[1]);

        if (config.encrypt && config.encryptionKey) {
          value = await decrypt(value, config.encryptionKey);
        }

        return value;
      }
    }
    return null;
  }
}
