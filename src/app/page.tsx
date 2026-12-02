import { About } from "@/components/about";
import { Contact } from "@/components/contact/contact";
import { Education } from "@/components/education";
import { FocusStrip } from "@/components/focus-strip";
import { Hero } from "@/components/hero/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SelectedWork } from "@/components/work/selected-work";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <FocusStrip />
        <SelectedWork />
        <About />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
