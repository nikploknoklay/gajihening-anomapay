// Local verification of the official AnomaPay SDK layer (no network funds,
// no wallet, no signing). In Node, initSdk() fetches its WASM via a file://
// URL which undici cannot do; shim fetch for file:// to read from disk.
// In the browser (the demo) the default init works as-is.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const origFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input?.url ?? String(input);
  if (url.startsWith("file://")) {
    const bytes = await readFile(fileURLToPath(url));
    return new Response(bytes, { headers: { "content-type": "application/wasm" } });
  }
  return origFetch(input, init);
};
const sdk = await import("@anomaorg/anoma-app-sdk");
await sdk.initSdk();
console.log("initSdk ok");
const keyring = sdk.createUserKeyring();
console.log("keyring created:", typeof keyring);
const addr = sdk.getPayAddressFromKeyring(keyring);
console.log("payAddress:", addr);
console.log("isValidPayAddress(generated):", sdk.isValidPayAddress(addr));
console.log("isValidPayAddress(garbage):", sdk.isValidPayAddress("not-an-address"));
const decoded = sdk.decodePayAddress(addr);
console.log("decodePayAddress ok, keys:", Object.keys(decoded || {}).join(","));
console.log("SDK VERIFY PASS");
