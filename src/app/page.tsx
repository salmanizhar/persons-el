import Link from "next/link";
import { FaqSection } from "@/components/faq-section";
import { Arrow } from "@/components/icons";
import { QuoteSection } from "@/components/quote-section";
import { ReviewSection } from "@/components/review-section";
import { faqContent } from "@/lib/faq";
import { getFacebookPosts } from "@/lib/facebook";
import { getInstagramPosts } from "@/lib/instagram";
import { homeSeoCopy } from "@/lib/home-seo-copy";
import { seoLandingPages } from "@/lib/seo-landing-pages";
import { services, site } from "@/lib/site";

const heroImageSrc = "/images/hero-home-electrician-v3-736.webp";
const heroImageSrcSet =
  "/images/hero-home-electrician-v3-560.webp 560w, /images/hero-home-electrician-v3-736.webp 736w, /images/hero-home-electrician-v3-1056.webp 1056w";
const heroImageSizes =
  "(max-width: 700px) calc(100vw - 16px), (max-width: 900px) calc(100vw - 48px), 736px";
export default async function Home() {
  const [instagramPosts, facebookPosts] = await Promise.all([
    getInstagramPosts(),
    getFacebookPosts(),
  ]);
  const featuredSocialPosts = [
    { post: instagramPosts[0], platform: "Instagram" },
    { post: facebookPosts[0], platform: "Facebook" },
    { post: instagramPosts[1], platform: "Instagram" },
  ];
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={heroImageSrc}
        imageSrcSet={heroImageSrcSet}
        imageSizes={heroImageSizes}
        fetchPriority="high"
      />
      <section className="hero hero-reference">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <h1>
              <span className="hero-title-line">Elektriker i Helsingborg.</span>
              <span className="hero-title-line hero-title-accent">
                Trygg el. Rätt gjort.
              </span>
            </h1>
            <p className="lead">{homeSeoCopy.lead}</p>
            <div className="hero-actions">
              <a className="button" href="#offert">
                Boka elektriker <Arrow />
              </a>
              <Link className="button button-secondary" href="/tjanster">
                Se våra tjänster
              </Link>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Exempel på våra elinstallationer"
          >
            <div className="hero-photo hero-photo-main">
              {/* eslint-disable-next-line @next/next/no-img-element -- Direct responsive assets avoid /_next/image delay for the LCP photo. */}
              <img
                className="hero-photo-image"
                src={heroImageSrc}
                srcSet={heroImageSrcSet}
                alt="Elektriker som kontrollerar en modern elcentral i ett svenskt hem"
                sizes={heroImageSizes}
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
        <div className="trust-rail">
          <div className="trust-track">
            <span>Snabb & pålitlig service</span>
            <span>Transparent prissättning</span>
            <span>Privat & företag</span>
            <span>Helsingborg med omnejd</span>
          </div>
        </div>
      </section>
      <section className="section why-section">
        <div className="shell why-grid">
          <div className="why-copy">
            <h2>
              <span>El gjort rätt.</span>{" "}
              <span className="why-title-accent">Från början.</span>
            </h2>
            <p>
              Vi kombinerar yrkesskicklighet med raka besked och respekt för din
              tid. Varje uppdrag planeras efter platsens förutsättningar och
              lämnas väl dokumenterat, rent och redo att användas.
            </p>
          </div>
          <div className="metric">
            <strong>100%</strong>
            <span>Fokus på säkerhet</span>
          </div>
          <div className="metric">
            <strong>10+</strong>
            <span>Typer av elarbeten</span>
          </div>
          <div className="metric">
            <strong>Lokalt</strong>
            <span>Helsingborg med omnejd</span>
          </div>
          <div className="metric">
            <strong>Snabbt</strong>
            <span>Svar på din förfrågan</span>
          </div>
        </div>
      </section>
      <section className="section home-seo-section">
        <div className="shell home-seo-grid">
          <div className="home-seo-intro">
            <p className="eyebrow">Elektriker Helsingborg</p>
            <h2>Behörig hjälp med el, pris och nästa steg.</h2>
            <p>
              Letar du efter en elektriker i Helsingborg som kan hjälpa med
              installation, felsökning, belysning eller elcentral? Perssons El
              arbetar lokalt med tydliga besked, praktiska lösningar och
              noggrant utförda elarbeten för hem, fastigheter och företag.
            </p>
          </div>
          <div className="seo-info-list">
            <article>
              <span>01</span>
              <h3>Vad kostar en elektriker?</h3>
              <p>
                Priset beror på omfattning, material, tillgänglighet och vad som
                behöver kontrolleras. Skicka en beskrivning så återkommer vi med
                ett tydligt nästa steg innan arbetet startar.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>ROT-avdrag för elarbete</h3>
              <p>
                Många elarbeten i bostad kan omfattas av ROT-avdrag på
                arbetskostnaden. Vi hjälper dig att reda ut vad som gäller för
                installationen eller felsökningen.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Privat, företag och fastigheter</h3>
              <p>
                Vi hjälper med el i villor, lägenheter, verksamhetslokaler och
                fastigheter i Helsingborg med omnejd.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section area-section">
        <div className="shell area-grid">
          <div className="area-copy">
            <p className="eyebrow">Områden och tjänster</p>
            <h2>Elektriker i Helsingborg med omnejd.</h2>
            <p>
              Perssons El tar uppdrag i Helsingborg och närliggande orter. Välj
              det som passar ditt behov, eller ring {site.phone} om du vill
              beskriva jobbet direkt.
            </p>
            <div className="area-note" aria-label="Serviceområden">
              <span>Helsingborg</span>
              <span>Elinstallation</span>
              <span>Felsökning</span>
            </div>
          </div>
          <div className="area-link-grid">
            {seoLandingPages
              .filter((page) => page.slug !== "helsingborg")
              .slice(0, 9)
              .map((page, index) => (
                <Link
                  className={index < 3 ? "is-priority" : undefined}
                  href={`/elektriker/${page.slug}`}
                  key={page.slug}
                >
                  <span>{page.eyebrow}</span>
                  <strong>{page.title}</strong>
                  <Arrow />
                </Link>
              ))}
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Det vi gör</p>
              <h2>
                El som fungerar
                <br />i verkligheten.
              </h2>
            </div>
            <p>
              Från den första kabeln till den sista kontrollen. Vi hjälper dig
              hitta en säker och hållbar lösning för arbetet som ska utföras.
            </p>
          </div>
          <div className="service-list">
            {services.map((service, i) => (
              <Link
                className="service-row"
                href={`/tjanster/${service.slug}`}
                key={service.slug}
              >
                <span className="service-index">0{i + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <Arrow diagonal />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section projects-preview">
        <div className="shell">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Instagram &amp; Facebook</p>
              <h2>Jobb vi delar.</h2>
            </div>
            <Link className="text-link" href="/sociala-medier">
              Se alla inlägg <Arrow />
            </Link>
          </div>
          <div className="project-grid">
            {featuredSocialPosts.map(({ post, platform }, index) => (
              <a
                className={`project-card project-${index + 1}`}
                href={post.permalink}
                key={`${platform}-${post.id}`}
                target="_blank"
                rel="noreferrer"
              >
                <div className="project-image">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Below-fold social previews avoid next/image client code on the home route. */}
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="project-label">{platform}</p>
                <h3 className="social-project-caption">{post.caption}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>
      <ReviewSection />
      <QuoteSection />
      <FaqSection content={faqContent.home} />
    </>
  );
}
