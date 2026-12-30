// Set only on the server after configuring the API, privacy notice and inbox.
export function apiOrigin() {
  const value = process.env.CYFRA_API_ORIGIN;
  if (!value) return null;
  try {
    const url = new URL(value);
    const local = ["localhost", "127.0.0.1"].includes(url.hostname) && !process.env.VERCEL;
    if (url.origin !== value || (url.protocol !== "https:" && !(local && url.protocol === "http:")))
      return null;
    return url.origin;
  } catch {
    return null;
  }
}
