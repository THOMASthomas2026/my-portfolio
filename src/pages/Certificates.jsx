import { useState } from "react";
import PageTitle from "../components/PageTitle";
import { certificates } from "../data/certificates";

function CertificateCard({ certificate, featured = false }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const issueDate = new Date(`${certificate.issueDate}T12:00:00`);

  return (
    <article className={`certificate-card${featured ? " certificate-card-featured" : ""}`}>
      {imageUnavailable ? (
        <div className="certificate-artwork-missing" role="status">
          Certificate scan file missing: <code>{certificate.image.replace(/^\//, "")}</code>
        </div>
      ) : (
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
          loading="lazy"
          onError={() => setImageUnavailable(true)}
        />
      )}
      <p className="section-kicker">{certificate.issuer} · {certificate.category}</p>
      <h2>{certificate.title}</h2>
      <p>{certificate.description}</p>
      <div className="certificate-meta">
        <time dateTime={certificate.issueDate}>
          {certificate.dateLabel || `Issued ${issueDate.toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}`}
        </time>
        {certificate.distinction && <span>With distinction</span>}
        {certificate.score && <span>Score {certificate.score}</span>}
        {certificate.credentialId && <span>Credential ID {certificate.credentialId}</span>}
      </div>
    </article>
  );
}

export default function Certificates() {
  const featuredCertificates = certificates.slice(0, 2);
  const developmentCertificates = certificates.slice(2, 17);
  const additionalCertificates = certificates.slice(17);

  return (
    <>
      <PageTitle
        eyebrow="CERTIFICATES"
        title="Learning, documented."
        description="Certificates and courses completed as I continue developing my software, computing, and cybersecurity skills."
      />
      <section className="section certificate-section certificate-featured-section" aria-labelledby="featured-certificates-title">
        <div className="container">
          <div className="certificate-section-heading">
            <span className="section-kicker">01 / FEATURED</span>
            <h2 id="featured-certificates-title">Featured certificates</h2>
          </div>
          <div className="certificate-grid certificate-grid-featured">
            {featuredCertificates.map((certificate) => (
              <CertificateCard certificate={certificate} featured key={`${certificate.issuer}-${certificate.title}`} />
            ))}
          </div>
        </div>
      </section>
      <section className="section certificate-section" aria-labelledby="development-certificates-title">
        <div className="container">
          <div className="certificate-section-heading">
            <span className="section-kicker">02 / DEVELOPMENT</span>
            <h2 id="development-certificates-title">Development learning progression</h2>
          </div>
          <div className="certificate-grid">
            {developmentCertificates.map((certificate) => (
              <CertificateCard certificate={certificate} key={`${certificate.issuer}-${certificate.title}`} />
            ))}
          </div>
        </div>
      </section>
      <section className="section certificate-section" aria-labelledby="additional-certificates-title">
        <div className="container">
          <div className="certificate-section-heading">
            <span className="section-kicker">03 / CYBERSECURITY &amp; COMPUTING</span>
            <h2 id="additional-certificates-title">Cybersecurity &amp; Computing</h2>
            <p>Security and computing credentials across fundamentals, ethical hacking, penetration testing, network security, Linux and operating systems, information security, and related disciplines.</p>
          </div>
          <div className="certificate-grid">
            {additionalCertificates.map((certificate) => (
              <CertificateCard certificate={certificate} key={`${certificate.issuer}-${certificate.title}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
