# My Kilikoode – Customer Menu

The public menu customers open by scanning the QR code on the table.
Built with **Next.js 16 (App Router)**. It reads the menu from the public API at
`https://my-kilikoode.vercel.app` (no login needed).

## How it works

| File | What it does |
| --- | --- |
| `src/app/page.tsx` | The page. A Server Component fetches the menu and passes it to the client |
| `src/lib/get-menu.ts` | Fetches `GET /api/menu` on the server, cached with `"use cache"` and refreshed about once a minute |
| `src/lib/menu.ts` | Shared types and helpers (prices, offers, API URL) |
| `src/components/MenuBrowser.tsx` | Search, Offers filter and the grid of dishes (client) |
| `src/components/MenuCard.tsx` | One dish card, links to `/?dish=<id>` |
| `src/components/DishSheet.tsx` | Dish details sheet: opens from `?dish=`, loads `GET /api/menu/:id` |
| `src/components/PhotoSlider.tsx` | Swipeable photos |
| `src/lib/image-loader.ts` | Asks Cloudinary for the right image size (used by every `<Image>`) |
| `src/app/error.tsx` | Shown if the menu can't load, with a Try again button |

## Run locally

```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy on Vercel (free)

1. Push this folder to a new GitHub repo, e.g. `my-kilikoode-menu`.
2. On vercel.com: **Add New → Project**, import the repo, click **Deploy**.
   Vercel detects Next.js automatically. No environment variables are needed.
3. Your menu is live at `https://<project-name>.vercel.app`. Point the QR code there.

Optional: set `NEXT_PUBLIC_API_URL` if your API moves to another address.

New dishes added in the admin app appear on the site within about a minute.
