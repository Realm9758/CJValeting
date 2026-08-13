import Image from "next/image";
import {
  about,
  booking,
  contact,
  hero,
  hours,
  identity,
  ratings,
  reviews,
  services,
  work,
} from "@/content/site";

function Star() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="star">
      <path d="M10 1.6 12.5 7l5.9.5-4.5 3.9 1.4 5.8L10 14.1 4.7 17.2l1.4-5.8L1.6 7.5 7.5 7z" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      <Star />
      <Star />
      <Star />
      <Star />
      <Star />
    </span>
  );
}

export default function Page() {
  return (
    <>
      <div className="topbar">
        <span className="brand">
          <span className="brand-full">{identity.name}</span>
          <span className="brand-short">{hero.nameLines[0]}</span>
        </span>
        <a className="btn btn-claret btn-small" href={contact.phoneHref}>
          {contact.phoneDisplay}
        </a>
      </div>

      <main>
        <section className="hero">
          <Image
            src={work.photos[0].src}
            alt={work.photos[0].alt}
            fill
            priority
            sizes="100vw"
            className="hero-img"
          />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-content">
            <h1 className="display">
              {hero.nameLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="label trade-line">{hero.classValue}</p>
            <p className="hero-meta">{hero.subLine}</p>
            <p className="tagline">{hero.tagline}</p>
            <div className="cta-row">
              <a className="btn btn-claret" href={contact.phoneHref}>
                {hero.callCta}
              </a>
              <a className="btn btn-ghost" href="#work">
                {hero.secondaryCta}
              </a>
            </div>
            <p className="rating-line">
              <Stars />
              <span>
                {ratings.score} · {ratings.detail}
              </span>
            </p>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="container">
            <h2 id="services-h" className="heading">
              {services.heading}
            </h2>
            <p className="intro">{services.intro}</p>
            <div className="service-groups">
              {services.groups.map((group) => (
                <div className="service-group" key={group.title}>
                  <h3 className="label">{group.title}</h3>
                  <ul className="service-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="container">
            <h2 id="work-h" className="heading">
              {work.heading}
            </h2>
            <div className="work-grid">
              {[2, 1, 0].map((index, position) => {
                const photo = work.photos[index];
                return (
                  <figure
                    className={position === 0 ? "work-card work-card-wide" : "work-card"}
                    key={photo.src}
                  >
                    <div className="work-frame">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes={
                          position === 0
                            ? "(max-width: 760px) 94vw, 1120px"
                            : "(max-width: 760px) 94vw, 48vw"
                        }
                      />
                    </div>
                    <figcaption>
                      <span className="label work-date">{photo.date}</span>
                      <span className="work-caption">{photo.caption}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="insta-line">
              {contact.instagramLabel}{" "}
              <a href={contact.instagramUrl} target="_blank" rel="noopener">
                {contact.instagramHandle}
              </a>
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="about-h">
          <div className="container container-narrow">
            <h2 id="about-h" className="heading">
              {about.heading}
            </h2>
            <div className="about-body">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <p className="footnote">{about.footnote}</p>
          </div>
        </section>

        <section className="section" aria-labelledby="reviews-h">
          <div className="container">
            <h2 id="reviews-h" className="heading">
              {reviews.heading}
            </h2>
            <p className="intro">{reviews.note}</p>
            <div className="review-grid">
              {reviews.entries.map((entry) => (
                <figure className="review" key={entry.quote.slice(0, 24)}>
                  <blockquote>{entry.quote}</blockquote>
                  <figcaption>{entry.source}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="book" aria-labelledby="book-h">
        <div className="container">
          <h2 id="book-h" className="heading">
            {booking.heading}
          </h2>
          <p className="intro">{booking.lead}</p>
          <a className="phone-big" href={contact.phoneHref}>
            {contact.phoneDisplay}
          </a>
          <div className="book-grid">
            <div className="book-cell">
              <h3 className="label">{booking.addressLabel}</h3>
              <p>{contact.addressLine}</p>
              <p>
                <a href={contact.mapsUrl} target="_blank" rel="noopener">
                  {contact.mapsLabel}
                </a>
              </p>
            </div>
            <div className="book-cell">
              <h3 className="label">{booking.hoursLabel}</h3>
              {hours.rows.map((row) => (
                <p key={row.days}>
                  {row.days}
                  <br />
                  {row.times}
                </p>
              ))}
            </div>
            <div className="book-cell">
              <h3 className="label">{booking.onlineLabel}</h3>
              <p>
                <a href={contact.instagramUrl} target="_blank" rel="noopener">
                  {contact.instagramHandle}
                </a>
              </p>
              <p>
                <a href={contact.facebookUrl} target="_blank" rel="noopener">
                  {contact.facebookLabel}
                </a>
              </p>
              <p>
                <a href={contact.emailHref}>{contact.email}</a>
              </p>
            </div>
          </div>
          <div className="smallprint">
            {booking.smallprint.map((line) => (
              <p key={line.slice(0, 24)}>{line}</p>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
