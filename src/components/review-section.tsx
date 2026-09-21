import { site } from "@/lib/site";

export function ReviewSection() {
  return (
    <section
      className="section customer-reviews"
      aria-labelledby="reviews-title"
    >
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Kundomdömen</p>
            <h2 id="reviews-title">Så tycker våra kunder.</h2>
          </div>
          <p>
            Läs vad våra kunder berättar om sina erfarenheter av Perssons El på
            Reco.
          </p>
        </div>
        <div className="reviews-panel">
          <iframe
            className="reco-review-widget"
            src="https://widget.reco.se/v2/venues/6077052/horizontal/xlarge?inverted=false&border=false&lang=sv"
            title="Perssons Elservice AB – Omdömen på Reco"
            height="225"
            loading="lazy"
          />
          <a
            className="text-link reviews-profile-link"
            href={site.recoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Läs alla omdömen på Reco <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
