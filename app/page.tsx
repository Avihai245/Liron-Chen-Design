import Header from "@/components/Header";
import HeroVideo from "@/components/HeroVideo";
import LeadForm from "@/components/LeadForm";
import Projects from "@/components/Projects";
import VideoGrid from "@/components/VideoGrid";
import Reviews from "@/components/Reviews";
import Counter from "@/components/Counter";
import Legal from "@/components/Legal";
import Effects from "@/components/Effects";
import CookieBanner from "@/components/CookieBanner";
import A11yWidget from "@/components/A11yWidget";
import FooterLinks from "@/components/FooterLinks";
import Manifesto from "@/components/Manifesto";
import Process from "@/components/Process";
import Parallax from "@/components/Parallax";
import WaModal from "@/components/WaModal";
import { IconPhone, IconWhatsapp } from "@/components/Icons";
import {
  ABOUT_POINTS,
  FAQ,
  SERVICES,
  SITE,
  STATS,
  TOP_REVIEW,
  TOURS,
  VIDEO_REVIEWS,
} from "@/lib/site";

/* Liron's 32 photos (public/img/u-01..u-32), wide and tall ones alternating. */
const STRIP_1 = [2, 5, 22, 3, 12, 9, 26, 6, 17, 18, 28, 13, 7, 14, 30, 4];
const STRIP_2 = [8, 10, 23, 32, 15, 29, 25, 20, 16, 21, 31, 24, 1, 19, 27, 11];
const photo = (n: number) => `/img/u-${String(n).padStart(2, "0")}.webp`;
/* Real widths at 520px height, so the strip never shifts while photos load. */
const TALL = new Set([3, 5, 6, 9, 10, 13, 14, 18, 20, 21, 29, 32]);

const PERKS = [
  "שיחת ייעוץ ראשונית ללא התחייבות",
  "ליווי אישי מהתכנון ועד מסירת המפתח",
  "התאמה לתקציב ופתרונות יצירתיים",
];

function LeadSection({
  id,
  formId,
  title,
  lead,
  cta,
  eyebrow,
}: {
  id?: string;
  formId: string;
  title: string;
  lead: string;
  cta: string;
  eyebrow: string;
}) {
  return (
    <section className="lead-sec" id={id} aria-labelledby={`${formId}-t`}>
      <div className="wrap lead-wrap">
        <div className="lead-intro rv">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${formId}-t`} className="h-xl">
            {title}
          </h2>
          <p className="lead">{lead}</p>
          <ul className="perks">
            {PERKS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="direct">
            <a href={SITE.whatsappHref} target="_blank" rel="noopener">
              <IconWhatsapp size={20} /> וואטסאפ
            </a>
            <a href={SITE.phoneHref}>
              <IconPhone size={18} /> <span dir="ltr">{SITE.phone}</span>
            </a>
          </div>
        </div>
        <div
          className="rv form-anchor"
          id={formId === "contact-top" ? "form" : undefined}
        >
          <LeadForm
            id={formId}
            cta={cta}
            title="קביעת פגישת ייעוץ"
            sub="השאירו פרטים ואחזור אליכם אישית."
          />
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        {/* HERO */}
        <section className="hero" id="top" aria-labelledby="hero-t">
          <HeroVideo />
          <div className="wrap hero-in">
            <p className="eyebrow">סטודיו לעיצוב פנים והום סטיילינג</p>
            <h1 id="hero-t">
              הופכת חללים
              <span className="line2">לסיפורים מעוררי השראה</span>
            </h1>
            <p className="hero-sub">
              עיצוב פנים מוקפד המשלב אסתטיקה, פונקציונליות וסגנון{" "}
              <span className="nb">על-זמני</span> המותאם בדיוק עבורכם.
            </p>
            <div className="hero-cta">
              <a className="btn btn-solid btn-lg" href="#form">
                לקביעת פגישת ייעוץ
              </a>
              <a className="btn btn-line btn-lg" href="#projects">
                לצפייה בפרויקטים
              </a>
            </div>
            <ul className="stats" aria-label="במספרים">
              {STATS.map((s) => (
                <li key={s.label}>
                  <strong>
                    <Counter n={s.n} prefix={s.prefix} suffix={s.suffix} />
                  </strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote" id="quote" aria-label="המלצה">
          <div className="wrap quote-in rv">
            <blockquote>
              <p>{TOP_REVIEW.text}</p>
              <footer>
                {TOP_REVIEW.name} <span>· {TOP_REVIEW.place}</span>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ABOUT */}
        <section className="sec about" id="about" aria-labelledby="about-t">
          <div className="wrap about-in">
            <figure className="about-img rv">
              <div className="about-frame">
                <img
                  className="main"
                  data-parallax="5"
                  src="/img/about-2-sm.webp"
                  srcSet="/img/about-2-600.webp 600w, /img/about-2-sm.webp 800w"
                  sizes="(max-width: 860px) 92vw, 42vw"
                  alt="לירון חן, מעצבת פנים, יושבת על כורסה בחלל שעיצבה"
                  loading="lazy"
                  width={800}
                  height={1000}
                />
              </div>
            </figure>
            <div className="about-txt rv">
              <p className="eyebrow">אודות</p>
              <h2 id="about-t" className="h-xl">
                נעים להכיר, לירון חן
              </h2>
              <p className="lead">
                מעצבת פנים והום סטיילינג במגזר הפרטי. בעלת ניסיון של מעל 8 שנים
                בתחום, עם תשוקה אדירה לעולם העיצוב והאסתטיקה.
              </p>
              <p className="lead">
                הקו המנחה אותי הוא עיצוב <span className="nb">על-זמני</span> תוך
                שמירה על קווים נקיים, שילוב בין פרקטיות ופונקציונליות וחיבור של
                חומרים וטקסטורות.
              </p>
              <ul className="ticks">
                {ABOUT_POINTS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a className="btn btn-solid" href="#form">
                בואו נדבר
              </a>
            </div>
          </div>
        </section>

        {/* MANIFESTO */}
        <Manifesto
          eyebrow="הפילוסופיה שלי"
          text="אני מאמינה שכל חלל צריך לספר את הסיפור של האנשים שחיים בו."
          sig="Liron Chen"
        />

        {/* SERVICES */}
        <section className="sec services" id="services" aria-labelledby="srv-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">תחומי התמחות</p>
              <h2 id="srv-t" className="h-xl">
                השירותים שלי
              </h2>
              <p className="lead">
                מעטפת מלאה של פתרונות עיצוב המותאמים אישית לצרכים, לתקציב
                ולחלומות שלכם.
              </p>
            </div>
            <ul className="srv-grid">
              {SERVICES.map((s) => (
                <li key={s.title} className="srv rv">
                  <div className="srv-img">
                    <img
                      src={`/img/${s.img}.webp`}
                      alt=""
                      loading="lazy"
                      width={900}
                      height={600}
                    />
                  </div>
                  <div className="srv-txt">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <a
                      href="#form"
                      className="link"
                      aria-label={`לפרטים נוספים על ${s.title}`}
                    >
                      לפרטים נוספים <span aria-hidden="true">←</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FORM 1 */}
        <LeadSection
          id="contact"
          formId="contact-top"
          eyebrow="פגישת ייעוץ"
          title="בואו נתחיל לדבר על החלום שלכם"
          lead="השאירו פרטים ואחזור אליכם לשיחת ייעוץ קצרה שבה נבין יחד איך אפשר להפוך את החלל שלכם למדויק עבורכם."
          cta="דברו איתי"
        />

        {/* PROCESS */}
        <Process />

        {/* VIDEO REVIEWS */}
        <section className="sec alt reels" id="reviews" aria-labelledby="rv-t">
          <div className="wrap">
            <div className="sec-head center rv">
              <p className="eyebrow c">מה אומרים עליי</p>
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

        {/* PROJECTS */}
        <section className="sec projects" id="projects" aria-labelledby="pj-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">תיק עבודות</p>
              <h2 id="pj-t" className="h-xl">
                פרויקטים נבחרים
              </h2>
              <p className="lead">
                הצצה לחלק מהחללים שעיצבתי לאחרונה, כל אחד מהם מספר סיפור אחר
                ומותאם אישית ללקוח.
              </p>
            </div>
            <Projects />
          </div>
        </section>

        {/* MARQUEE + TOURS */}
        <section className="strips" aria-label="הצצה לפרויקטים">
          {[STRIP_1, STRIP_2].map((row, r) => (
            <div className="strip-wrap" key={r} aria-hidden="true">
              <div className={`strip${r ? " strip-2" : ""}`}>
                {[...row, ...row].map((n, i) => (
                  <figure key={i}>
                    <img
                      src={photo(n)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={TALL.has(n) ? 347 : 780}
                      height={520}
                    />
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <div className="wrap tours">
            <h3 className="h-md rv">סיור בפרויקטים</h3>
            <VideoGrid items={TOURS} />
          </div>
        </section>

        {/* WRITTEN REVIEWS */}
        <section className="sec alt reviews" aria-labelledby="tr-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">לקוחות ממליצים</p>
              <h2 id="tr-t" className="h-xl">
                מה אומרים עליי
              </h2>
            </div>
            <Reviews />
          </div>
        </section>

        {/* FAQ */}
        <section className="sec faq" id="faq" aria-labelledby="faq-t">
          <div className="wrap faq-in">
            <div className="sec-head rv">
              <p className="eyebrow">שאלות ותשובות</p>
              <h2 id="faq-t" className="h-xl">
                כל מה שרציתם לדעת
              </h2>
              <p className="lead">
                ריכזתי עבורכם את השאלות הנפוצות ביותר לגבי תהליך העבודה יחד.
              </p>
            </div>
            <div className="faq-list rv">
              {FAQ.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FORM 2 */}
        <LeadSection
          formId="contact-bottom"
          eyebrow="בואו נתחיל"
          title="בואו נתחיל לעצב את הבית שלכם"
          lead="השאירו פרטים ואחזור אליכם לשיחת ייעוץ ראשונית ללא התחייבות."
          cta="דברו איתי"
        />
      </main>

      <footer className="ftr">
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
      <Effects />
      <Parallax />
      <CookieBanner />
      <A11yWidget />
      <WaModal />
    </>
  );
}
