
const industries = [
  {
    title: "Nationalised Banks",
    description:
      "Reliable gold purity verification for banking operations and gold-backed lending.",
    image:
      "/images/images.jpeg"
  },
  {
    title: "Private Sector Banks",
    description:
      "Precision analysis that supports confident gold valuation and customer service.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85",
  },
  {
    title: "Co-operative Banks",
    description:
      "Accessible and dependable gold testing for cooperative banking institutions.",
    image:
      "/images/img.webp",
  },
  {
    title: "NBFCs",
    description:
      "Efficient purity analysis for financial institutions offering secured lending.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=85",
  },
  {
    title: "Gold Loan Institutions",
    description:
      "Non-destructive gold testing for accurate appraisal and informed lending decisions.",
    image:
      "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=900&q=85",
  },
];

export default function Industries() {
  return (
    <section className="industries-section" id="industries">
      <div className="industries-header">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" />
            WHO WE SERVE
          </div>

          <h2>
            Built for the
            <br />
            <span>Gold Finance Industry.</span>
          </h2>
        </div>
      </div>

      <div className="industries-grid">
        {industries.map((industry, index) => (
          <article className="industry-card" key={industry.title}>
            <img
              src={industry.image}
              alt={industry.title}
              loading="lazy"
            />

            <div className="industry-overlay" />

            <div className="industry-content">
              <span className="industry-number">
                0{index + 1}
              </span>

              <h3>{industry.title}</h3>

              <p>{industry.description}</p>

              <span className="industry-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
