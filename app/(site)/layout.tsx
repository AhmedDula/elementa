import SmoothScroll from "./_components/SmoothScroll";
import SiteNav from "./_components/SiteNav";
import SiteFooter from "./_components/SiteFooter";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SmoothScroll>
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </SmoothScroll>
  );
}
