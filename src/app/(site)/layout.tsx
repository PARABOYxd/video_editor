import ClosingCTA from "@/components/layout/ClosingCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HideOnPath from "@/components/layout/HideOnPath";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import CustomCursor from "@/components/motion/CustomCursor";
import PageTransition from "@/components/motion/PageTransition";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { showWhatsApp, whatsappHref } from "@/config/contact";
import { getProfile, getServices } from "@/lib/content";
import { hasWork } from "@/lib/work";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, services, showWork] = await Promise.all([getProfile(), getServices(), hasWork()]);
  const whatsapp = whatsappHref();

  return (
    <div id="top">
      <a
        href="#main"
        data-behind-menu
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-skip focus:rounded focus:bg-ink focus:px-4 focus:py-3 focus:text-on-dark"
      >
        Skip to content
      </a>
      <Header showWork={showWork} />
      {/* Phones: room under the last section so the floating WhatsApp button never sits on its last lines. */}
      <main id="main" tabIndex={-1} data-behind-menu className="pb-24 md:pb-0">
        {children}
      </main>
      <HideOnPath paths={showWork ? ["/", "/contact"] : ["/", "/contact", "/work"]}>
        <div data-behind-menu>
          <ClosingCTA />
        </div>
      </HideOnPath>
      <Footer profile={profile} services={services} showWork={showWork} />
      {showWhatsApp && <WhatsAppButton href={whatsapp} label="Chat with us on WhatsApp" />}
      <ScrollReveal />
      <PageTransition />
      <CustomCursor />
    </div>
  );
}
