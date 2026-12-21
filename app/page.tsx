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
import ProcessStory from "@/components/ProcessStory";
import Parallax from "@/components/Parallax";
import WaModal from "@/components/WaModal";
import { IconPhone, IconWhatsapp } from "@/components/Icons";
import {
  ABOUT_POINTS,
  FAQ,
  SERVICES,
  SITE,
  STATS,
  TOURS,
  VIDEO_REVIEWS,
} from "@/lib/site";

const STRIP_1 = [
  "g-03",
  "p-hitower-sm",
  "g-05",
  "g-12",
  "p-modiin-sm",
  "g-10",
  "p-lobby-sm",
  "g-04",
];
const STRIP_2 = [
  "g-08",
  "p-pt-sm",
  "g-11",
  "p-moshav-reno-sm",
  "g-06",
  "p-medassis-sm",
  "g-09",
  "p-safeshare-sm",
];

const PERKS = [
  "שיחת ייעוץ ראשונית ללא התחייבות",
  "ליווי אישי מהתכנון ועד מסירת המפתח",
  "התאמה לתקציב ופתרונות יצירתיים",
  "חוזרים אליכם בהקדם",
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
      <img
        className="lead-bg"
        src="/img/p-hitower-sm.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        data-parallax="6"
      />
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
          <figure className="mini-rev">
            <img
              src="/img/about-2-sm.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <figcaption>
              <span className="stars" aria-label="5 כוכבים">
                ★★★★★
              </span>
              <p>״זכינו בך אכן מעצבת על!!!״</p>
              <small>רותם וקובי בנגייב, מודיעין</small>
            </figcaption>
          </figure>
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
            sub="השאירו פרטים ולירון תחזור אליכם אישית."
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
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap hero-in">
            <p className="eyebrow light">סטודיו לעיצוב פנים והום סטיילינג</p>
            <h1 id="hero-t">
              הופכים חללים
              <span className="line2">לסיפורים מעוררי השראה</span>
            </h1>
            <p className="hero-sub">
              עיצוב פנים מוקפד המשלב אסתטיקה, פונקציונליות וסגנון על-זמני המותאם
              בדיוק עבורכם.
            </p>
            <div className="hero-cta">
              <a className="btn btn-solid btn-lg" href="#form">
                לקביעת פגישת ייעוץ
              </a>
              <a className="btn btn-ghost btn-lg" href="#projects">
                לצפייה בפרויקטים
              </a>
            </div>
            <ul className="stats" aria-label="במספרים">
              {STATS.map((s) => (
                <li key={s.label}>
                  <strong>
                    <Counter n={s.n} suffix={s.suffix} />
                  </strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <a href="#quote" className="scroll-cue" aria-label="גלילה לתוכן">
            <span />
          </a>
        </section>

        {/* QUOTE */}
        <section className="quote" id="quote" aria-label="המלצה">
          <div className="wrap quote-in rv">
            <span className="q-mark" aria-hidden="true">
              ”
            </span>
            <blockquote>
              <p>
                לאורך כל הדרך, היא הפגינה מקצועיות יוצאת דופן, הייתה זמינה תמיד,
                והצליחה לשלב בין עבודה מהירה ליעילות מרשימה. היא הצליחה לקלוע
                לטעמנו בצורה מדויקת, תוך הפגנת סבלנות, חיוך ויחס אישי וחם.
              </p>
              <footer>
                משה ועדית פורטל <span>· שוהם</span>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ABOUT */}
        <section className="sec alt about" id="about" aria-labelledby="about-t">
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
              <img
                className="about-logo"
                src="/img/lw.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={116}
                height={143}
              />
            </figure>
            <div className="about-txt rv">
              <p className="eyebrow">אודות</p>
              <h2 id="about-t" className="h-xl">
                נעים להכיר, לירון חן
              </h2>
              <p className="lead">
                מעצבת פנים והום סטיילינג במגזר הפרטי והעסקי. בעלת ניסיון של כ-8
                שנים בתחום עם תשוקה אדירה לעולם העיצוב והאסתטיקה.
              </p>
              <p className="lead">
                הקו המנחה אותי הוא עיצוב על-זמני תוך שמירה על קווים נקיים, שילוב
                בין פרקטיות ופונקציונליות וחיבור של חומרים וטקסטורות.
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
                שירותי המשרד
              </h2>
              <p className="lead">
                מעטפת מלאה של פתרונות עיצוב המותאמים אישית לצרכים, לתקציב
                ולחלומות שלכם.
              </p>
            </div>
            <ul className="srv-grid">
              {SERVICES.map((s, i) => (
                <li key={s.title} className="srv rv">
                  <div className="srv-img">
                    <img
                      src={`/img/${s.img}-sm.webp`}
                      alt=""
                      loading="lazy"
                      width={800}
                      height={533}
                    />
                  </div>
                  <span className="srv-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#form" className="link">
                    לפרטים נוספים <span aria-hidden="true">←</span>
                  </a>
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
          lead="השאירו פרטים ונחזור אליכם לשיחת ייעוץ קצרה שבה נבין יחד איך אפשר להפוך את החלל שלכם למדויק עבורכם."
          cta="דברו איתי"
        />

        {/* PROCESS (pinned) */}
        <ProcessStory />

        {/* VIDEO REVIEWS */}
        <section className="sec alt reels" id="reviews" aria-labelledby="rv-t">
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

        {/* PROJECTS */}
        <section className="sec projects" id="projects" aria-labelledby="pj-t">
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
          </div>
        </section>

        {/* MARQUEE + TOURS */}
        <section className="strips alt" aria-label="הצצה לפרויקטים">
          {[STRIP_1, STRIP_2].map((row, r) => (
            <div className="strip-wrap" key={r} aria-hidden="true">
              <div className={`strip${r ? " strip-2" : ""}`}>
                {[...row, ...row].map((n, i) => (
                  <figure key={i}>
                    <img
                      src={`/img/${n}.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={300}
                    />
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <div className="wrap tours">
            <h3 className="h-md rv">סיור בפרויקטים</h3>
            <VideoGrid items={TOURS} two />
          </div>
        </section>

        {/* WRITTEN REVIEWS */}
        <section className="sec reviews" aria-labelledby="tr-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">לקוחות ממליצים</p>
              <h2 id="tr-t" className="h-xl">
                מה אומרים עלינו
              </h2>
            </div>
            <Reviews />
          </div>
        </section>

        {/* FAQ */}
        <section className="sec alt faq" id="faq" aria-labelledby="faq-t">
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
          lead="השאירו פרטים ונחזור אליכם בהקדם לשיחת ייעוץ ראשונית ללא התחייבות."
          cta="שלח"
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
