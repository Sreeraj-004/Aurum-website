
const industries = [
  {
    number: "01",
    title: "Nationalised Banks",
    image: "/images/images.jpeg",
  },
  {
    number: "02",
    title: "Private Sector Banks",
    image: "/images/oro.jpeg",
  },
  {
    number: "03",
    title: "Co-operative Banks",
    image: "/images/kerala.png",
  },
  {
    number: "04",
    title: "NBFCs",
    image: "/images/wincoast.jpeg",
  },
  {
    number: "05",
    title: "Gold Loan Institutions",
    image:
      "/images/muthoot.jpg",
  },
];

export default function Industries() {
  return (
    <section className="industries-section industries-editorial" id="industries">
      <div className="industries-header">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" />
            WHO WE SERVE
          </div>

          <h2>
            Trusted Across the
            <br />
            <span>Gold Finance Industry.</span>
          </h2>
        </div>

        <p className="industries-subtitle">
          Precision gold analysis for institutions where
          accuracy and trust matter.
        </p>
      </div>

      <div className="industries-grid">
        {industries.map((industry) => (
          <article className="industry-card" key={industry.number}>
            <img
              src={industry.image}
              alt={industry.title}
              loading="lazy"
            />

            <div className="industry-overlay" />

            <div className="industry-content">
              <span className="industry-number">
                {industry.number}
              </span>

              <h3>{industry.title}</h3>

              <span className="industry-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
