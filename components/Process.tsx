import { PROCESS } from "@/lib/site";

/** The five steps of the work, all visible together on about one screen. */
export default function Process() {
  return (
    <section className="sec process" id="process" aria-labelledby="pr-t">
      <div className="wrap proc-in">
        <figure className="proc-img rv">
          <img
            src="/img/about-1-sm.webp"
            alt="לירון חן בבית שעיצבה"
            loading="lazy"
            width={800}
            height={1000}
          />
        </figure>
        <div>
          <div className="sec-head rv">
            <p className="eyebrow">איך זה עובד?</p>
            <h2 id="pr-t" className="h-xl">
              תהליך העבודה שלי
            </h2>
          </div>
          <ol className="steps">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="rv">
                <span className="step-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
