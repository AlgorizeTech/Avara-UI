import "../globals.css";
import { CatalogFrame } from "@/components/site/CatalogFrame";

// Internal stage embedded by the catalog cards, not a page: never index it.
// Under /preview so the site header, theme control and analytics stay out of it.
// The card to show comes in as `?id=`, read on the client, because the previews
// are client modules the server cannot enumerate.
export const metadata = {
  robots: { index: false, follow: false },
};

export default function CatalogFramePage() {
  return <CatalogFrame />;
}
