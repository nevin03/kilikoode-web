import "server-only";
import { cacheLife } from "next/cache";
import { API_URL, type MenuItem } from "./menu";

// Fetch the whole menu on the server.
// "use cache" + cacheLife("minutes") means: serve the cached menu instantly,
// and refresh it in the background at most once a minute. So a dish added in the
// admin app shows up on this site within about a minute.
export async function getMenu(): Promise<MenuItem[]> {
  "use cache";
  cacheLife("minutes");

  const res = await fetch(`${API_URL}/api/menu`);
  if (!res.ok) throw new Error(`Menu request failed (${res.status})`);
  return res.json();
}
