import { CookieManager, configure } from "@shrikant-28/cookie-manager";

configure({
  encrypt: true,
  encryptionKey: "my-secret",
  defaultOptions: { days: 7 }
});

await CookieManager.set("user", "Shrikant");
console.log(await CookieManager.get("user"));
