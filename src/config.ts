import { CookieConfig } from "./types";

let config: CookieConfig = {
  encrypt: false,
};

export function configure(newConfig: CookieConfig) {
  config = { ...config, ...newConfig };
}

export function getConfig(): CookieConfig {
  return config;
}
