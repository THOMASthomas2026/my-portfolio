import React from "react";

export default function PageTitle({ eyebrow, title, text, description }) {
  return (
    <section className="page-hero">
      <div className="container narrow">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {(description || text) && <p>{description || text}</p>}
      </div>
    </section>
  );
}
