// Helpers for tests that start the API on a random port and call it with fetch.

import type { AddressInfo } from "node:net";

/** The TCP port a listening server is bound to; throws if it is not listening on one. */
export function portOf(server: { address(): AddressInfo | string | null }): number {
  const address = server.address();
  if (address === null || typeof address === "string") throw new Error("server is not listening on a TCP port");
  return address.port;
}

/** A response body, typed by the caller. */
export async function json<T>(res: Response): Promise<T> {
  const body: T = await res.json();
  return body;
}
