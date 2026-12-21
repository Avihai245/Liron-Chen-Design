import Header from "@/components/Header";
import HeroVideo from "@/components/HeroVideo";
import LeadForm from "@/components/LeadForm";
import Projects from "@/components/Projects";
import VideoStrip from "@/components/VideoStrip";
import Reviews from "@/components/Reviews";
import Counter from "@/components/Counter";
import Legal from "@/components/Legal";
import Effects from "@/components/Effects";
import CookieBanner from "@/components/CookieBanner";
import A11yWidget from "@/components/A11yWidget";
import FooterLinks from "@/components/FooterLinks";
import { IconPhone, IconWhatsapp } from "@/components/Icons";
import {
  ABOUT_POINTS,
  FAQ,
  PROCESS,
  SERVICES,
  SITE,
  STATS,
  TOURS,
  VIDEO_REVIEWS,
} from "@/lib/site";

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
              עיצוב פנים מוקפד המשלב אסתטיקה, פונקציונליות וסגנון על-זמני המותאם בדיוק עבורכם.
            </p>
            <div className="hero-cta">
              <a className="btn btn-solid btn-lg" href="#contact">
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
                לאורך כל הדרך, היא הפגינה מקצועיות יוצאת דופן, הייתה זמינה תמיד, והצליחה לשלב בין
                עבודה מהירה ליעילות מרשימה. היא הצליחה לקלוע לטעמנו בצורה מדויקת, תוך הפגנת סבלנות,
                חיוך ויחס אישי וחם.
              </p>
              <footer>
                משה ועדית פורטל <span>· שוהם</span>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ABOUT */}
        <section className="sec about" id="about" aria-labelledby="about-t">
          <div className="wrap about-in">
            <figure className="about-img rv">
              <img
                src="/img/about-2-sm.webp"
                srcSet="/img/about-2-sm.webp 800w, /img/about-2.webp 1600w"
                sizes="(max-width: 760px) 92vw, 40vw"
                alt="לירון חן, מעצבת פנים, יושבת על כורסה בחלל שעיצבה"
                loading="lazy"
                width={800}
                height={1200}
              />
              <img
                className="about-logo"
                src="/img/lb.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={110}
                height={174}
              />
            </figure>
            <div className="about-txt rv">
              <p className="eyebrow">אודות</p>
              <h2 id="about-t" className="h-xl">
                נעים להכיר, לירון חן
              </h2>
              <p className="lead">
                מעצבת פנים והום סטיילינג במגזר הפרטי והעסקי. בעלת ניסיון של כ-8 שנים בתחום עם תשוקה
                אדירה לעולם העיצוב והאסתטיקה.
              </p>
              <p>
                הקו המנחה אותי הוא עיצוב על-זמני תוך שמירה על קווים נקיים, שילוב בין פרקטיות
                ופונקציונליות וחיבור של חומרים וטקסטורות. אני מאמינה שכל חלל צריך לספר את הסיפור של
                האנשים שחיים בו.
              </p>
              <ul className="ticks">
                {ABOUT_POINTS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a className="btn btn-dark" href="#contact">
                בואו נדבר
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec services" id="services" aria-labelledby="srv-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">תחומי התמחות</p>
              <h2 id="srv-t" className="h-xl">
                שירותי המשרד
              </h2>
              <p className="lead">
                מעטפת מלאה של פתרונות עיצוב המותאמים אישית לצרכים, לתקציב ולחלומות שלכם.
              </p>
            </div>
            <ul className="srv-grid">
              {SERVICES.map((s, i) => (
                <li key={s.title} className="srv rv">
                  <div className="srv-img">
                    <img src={`/img/${s.img}-sm.webp`} alt="" loading="lazy" width={800} height={533} />
                  </div>
                  <span className="srv-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#contact" className="link">
                    לפרטים נוספים <span aria-hidden="true">←</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FORM 1 */}
        <section className="sec dark form-sec" id="contact" aria-labelledby="c-t">
          <div className="wrap form-wrap">
            <div className="form-intro rv">
              <p className="eyebrow light">פגישת ייעוץ</p>
              <h2 id="c-t" className="h-xl">
                בואו נתחיל לדבר על החלום שלכם
              </h2>
              <p className="lead">
                השאירו פרטים ונחזור אליכם לשיחת ייעוץ קצרה שבה נבין יחד איך אפשר להפוך את החלל שלכם
                למדויק עבורכם.
              </p>
              <div className="direct">
                <a href={SITE.whatsappHref} target="_blank" rel="noopener">
                  <IconWhatsapp size={20} /> וואטסאפ
                </a>
                <a href={SITE.phoneHref}>
                  <IconPhone size={18} /> <span dir="ltr">{SITE.phone}</span>
                </a>
              </div>
            </div>
            <div className="rv">
              <LeadForm id="contact-top" />
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="sec process" id="process" aria-labelledby="pr-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow">איך זה עובד?</p>
              <h2 id="pr-t" className="h-xl">
                תהליך העבודה שלנו
              </h2>
            </div>
            <ol className="steps">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="step rv">
                  <span className="step-n">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* VIDEO REVIEWS */}
        <section className="sec dark reels" id="reviews" aria-labelledby="rv-t">
          <div className="wrap">
            <div className="sec-head rv">
              <p className="eyebrow light">מה אומרים עלינו</p>
              <h2 id="rv-t" className="h-xl">
                הסיפורים מאחורי העיצוב
              </h2>
              <p className="lead">לקוחות ממליצים, במילים שלהם. לחצו על סרטון כדי לצפות עם קול.</p>
            </div>
            <VideoStrip items={VIDEO_REVIEWS} />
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
                הצצה לחלק מהחללים שעיצבנו לאחרונה, כל אחד מהם מספר סיפור אחר ומותאם אישית ללקוח.
              </p>
            </div>
            <Projects />
            <div className="tours">
              <h3 className="h-md rv">סיור בפרויקטים</h3>
              <VideoStrip items={TOURS} sound={false} />
            </div>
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
        <section className="sec faq" id="faq" aria-labelledby="faq-t">
          <div className="wrap faq-in">
            <div className="sec-head rv">
              <p className="eyebrow">שאלות ותשובות</p>
              <h2 id="faq-t" className="h-xl">
                כל מה שרציתם לדעת
              </h2>
              <p className="lead">ריכזתי עבורכם את השאלות הנפוצות ביותר לגבי תהליך העבודה יחד.</p>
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
        <section className="sec dark form-sec final" aria-labelledby="c2-t">
          <img className="final-bg" src="/img/p-hitower-sm.webp" alt="" aria-hidden="true" loading="lazy" />
          <div className="wrap form-wrap">
            <div className="form-intro rv">
              <img className="final-logo" src="/img/lw.png" alt="לירון חן עיצוב פנים" width={140} height={173} loading="lazy" />
              <h2 id="c2-t" className="h-xl">
                בואו נתחיל לעצב את הבית שלכם
              </h2>
              <p className="lead">
                השאירו פרטים ונחזור אליכם בהקדם לשיחת ייעוץ ראשונית ללא התחייבות.
              </p>
            </div>
            <div className="rv">
              <LeadForm id="contact-bottom" cta="שלח" />
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap ftr-in">
          <p>© 2026 לירון חן סטודיו לעיצוב פנים. כל הזכויות שמורות.</p>
          <FooterLinks />
        </div>
      </footer>

      <Legal />
      <Effects />
      <CookieBanner />
      <A11yWidget />
    </>
  );
}
