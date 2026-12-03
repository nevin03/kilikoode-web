import { Suspense } from "react";
import { getMenu } from "@/lib/get-menu";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MenuBrowser from "@/components/MenuBrowser";
import MenuSkeleton from "@/components/MenuSkeleton";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<MenuSkeleton />}>
        <Menu />
      </Suspense>
      <SiteFooter />
    </>
  );
}

// Server Component: fetches the menu from your API (cached, see lib/get-menu.ts)
// and hands it to the interactive browser on the client.
async function Menu() {
  const items = await getMenu();
  return <MenuBrowser items={items} />;
}
