import type { Metadata } from "next";
import Projects from "@/components/Projects";
import VideoGrid from "@/components/VideoGrid";
import Legal from "@/components/Legal";
import Effects from "@/components/Effects";
import CookieBanner from "@/components/CookieBanner";
import A11yWidget from "@/components/A11yWidget";
import FooterLinks from "@/components/FooterLinks";
import { IconPhone, IconWhatsapp } from "@/components/Icons";
import { SITE, TOURS, VIDEO_REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "תודה רבה | לירון חן עיצוב פנים",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <>
      <header className="hdr solid">
        <div className="wrap hdr-in">
          <a
            href="/"
            className="logo"
            aria-label="לירון חן, עיצוב פנים. חזרה לדף הבית"
          >
            <img src="/img/lwb.png" alt="" width={150} height={88} />
          </a>
          <div className="hdr-cta">
            <a className="btn btn-ghost btn-sm" href="/">
              חזרה לדף הבית
            </a>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="ty-hero" aria-labelledby="ty-t">
          <img
            className="ty-bg"
            src="/img/p-hitower-sm.webp"
            alt=""
            aria-hidden="true"
          />
          <div className="wrap ty-in">
            <span className="lt-orn" aria-hidden="true">
              <i />
            </span>
            <h1 id="ty-t" className="ty-title">
              תודה רבה שהשארתם פרטים
            </h1>
            <p className="ty-sub">
              לירון תחזור אליכם בהקדם. רוצים לדבר כבר עכשיו?
            </p>
            <ul className="ty-circles">
              <li>
                <a
                  className="ty-c wa"
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener"
                >
                  <span className="ty-ic">
                    <IconWhatsapp size={34} />
                  </span>
                  <span>שיחת וואטסאפ</span>
                </a>
              </li>
              <li>
                <a className="ty-c ph" href={SITE.phoneHref}>
                  <span className="ty-ic">
                    <IconPhone size={30} />
                  </span>
                  <span>
                    התקשרו <span dir="ltr">{SITE.phone}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="sec alt reels" aria-labelledby="rv-t">
          <div className="wrap">
            <div className="sec-head center rv">
              <p className="eyebrow c">מה אומרים עלינו</p>
              <h2 id="rv-t" className="h-xl">
                הסיפורים מאחורי העיצוב
              </h2>
              <p className="lead">
                לקוחות ממליצים, במילים שלהם. לחצו על סרטון כדי לצפות עם קול.
              </p>
            </div>
            <VideoGrid items={VIDEO_REVIEWS} />
          </div>
        </section>

        <section className="sec projects" aria-labelledby="pj-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">תיק עבודות</p>
              <h2 id="pj-t" className="h-xl">
                פרויקטים נבחרים
              </h2>
              <p className="lead">
                הצצה לחלק מהחללים שעיצבנו לאחרונה, כל אחד מהם מספר סיפור אחר
                ומותאם אישית ללקוח.
              </p>
            </div>
            <Projects />
            <div className="tours ty-tours">
              <h3 className="h-md rv">סיור בפרויקטים</h3>
              <VideoGrid items={TOURS} two />
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr ty-ftr">
        <div className="wrap ftr-in">
          <FooterLinks />
          <div className="ftr-bottom">
            <p>© 2026 לירון חן סטודיו לעיצוב פנים. כל הזכויות שמורות.</p>
            <p className="f-credit">
              דף זה פותח ע״י{" "}
              <a
                href="https://www.instagram.com/sabatier_group_ai_marketing/"
                target="_blank"
                rel="noopener noreferrer"
                lang="en"
                dir="ltr"
              >
                Sabatier Group
              </a>
            </p>
          </div>
        </div>
      </footer>

      <Legal />
      <Effects bar={false} />
      <CookieBanner />
      <A11yWidget />
    </>
  );
}
