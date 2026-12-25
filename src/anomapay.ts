/**
 * Adapter for the official AnomaPay SDK (@anomaorg/anoma-app-sdk).
 * Docs: https://docs.anoma.net/getting-started
 *       https://docs.anoma.net/build-simple-app
 *
 * Local layer (works without credentials): WASM init, keyring creation,
 * Pay Address generation / validation / decoding.
 *
 * Backend layer (NOT faked): mint, shielded balance, private send and burn
 * need Anoma Pay backend + indexer + Envio access, which the docs say
 * requires credentials from Heliax. Those calls plug in here once granted:
 *   backendUrl  https://backend.anoma.money
 *   indexerUrl  https://indexer.anoma.money
 *   envioUrl    https://envio.anoma.money/v1/graphql
 * Supported chains per docs include BSC. No wallet connection, signing,
 * deposit, or mainnet transfer happens in this demo.
 */

type Sdk = Record<string, unknown>;

let sdkPromise: Promise<Sdk> | null = null;

async function loadSdk(): Promise<Sdk> {
  if (!sdkPromise) {
    sdkPromise = (async () => {
      const sdk = (await import("@anomaorg/anoma-app-sdk")) as unknown as Sdk;
      const init = (sdk.initWasm ?? sdk.initSdk) as
        | (() => Promise<unknown>)
        | undefined;
      if (init) await init();
      return sdk;
    })();
  }
  return sdkPromise;
}

export async function generatePayAddress(): Promise<string> {
  const sdk = await loadSdk();
  const createUserKeyring = sdk.createUserKeyring as () => unknown;
  const keyring = createUserKeyring();
  const getPayAddress = sdk.getPayAddressFromKeyring as
    | ((k: unknown) => string)
    | undefined;
  if (getPayAddress) return getPayAddress(keyring);
  const extract = sdk.extractUserPublicKeys as (k: unknown) => unknown;
  const encode = sdk.encodePayAddress as (p: unknown) => string;
  return encode(extract(keyring));
  // Keyring is intentionally not persisted by default: serialized keyrings
  // contain private key material (docs: sessionStorage / encrypted vault only).
}

export async function validatePayAddress(address: string): Promise<boolean> {
  const sdk = await loadSdk();
  const isValid = sdk.isValidPayAddress as ((a: string) => boolean) | undefined;
  if (!isValid) throw new Error("SDK build has no isValidPayAddress export");
  return isValid(address);
}

export const BACKEND_REQUIREMENT =
  "Anoma Pay backend/indexer/Envio credentials from Heliax (docs.anoma.net/build-simple-app)";
