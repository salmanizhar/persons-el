import Image from "next/image";
import { site } from "@/lib/site";
import { QuoteForm } from "./quote-form";

export function QuoteSection() {
  return (
    <section className="quote-section" id="offert">
      <div className="shell quote-grid">
        <div>
          <p className="eyebrow light">Din förfrågan</p>
          <h2>Vad ska kopplas?</h2>
          <p>
            Beskriv jobbet kort så återkommer vi med nästa steg. För akuta
            ärenden – ring oss direkt.
          </p>
          <div className="contact-lines quote-contact-lines">
            <a href={`tel:${site.phoneHref}`}>
              <span>Telefon</span>
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <span>E-post</span>
              {site.email}
            </a>
            <p>
              <span>Område</span>Helsingborg med omnejd
            </p>
          </div>
          <div className="quote-review">
            <p>Har vi redan hjälpt dig?</p>
            <div className="review-links">
              <a
                className="reco-compact-link"
                href={site.recoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/reco-icon.svg"
                  alt=""
                  width={16}
                  height={18}
                />
                Lämna omdöme på <span>Reco</span>
              </a>
              <a
                className="trustpilot-compact-link"
                href="https://se.trustpilot.com/review/personsel.se"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lämna omdöme på <span>Trustpilot</span>
              </a>
            </div>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
