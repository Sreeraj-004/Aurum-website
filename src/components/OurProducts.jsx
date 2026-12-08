
import { useState } from "react";
import "../OurProducts.css";

const products = [
  {
    id: "7700",
    name: "AURUM 7700",
    category: "MAJOR MODEL",
    image: "/images/7700a.png",
    capacity: "1 mg – 600 g",
    videoUrl: "https://youtu.be/R4nK5slAiFw?si=IojVFPphZ2o4PXUX",
    description:
      "A powerful and feature-rich gold analysis solution designed for professional environments.",
    features: [
      "1 mg – 600 g weighing capacity",
      "Built-in RS232 connectivity",
      "Integrated dryer",
    ],
  },
  {
    id: "7707",
    name: "AURUM 7707",
    category: "MID-SIZE MODEL",
    image: "/images/7707a.png",
    capacity: "10 mg – 600 g",
    videoUrl: "https://youtu.be/A2s9BeIf_RQ?si=R_bybcTR-ADoEE4g",
    description:
      "A balanced solution offering reliable gold analysis in a medium-sized machine.",
    features: [
      "10 mg – 600 g weighing capacity",
      "Medium-sized machine",
    ],
  },
  {
    id: "7701",
    name: "AURUM 7701",
    category: "COMPACT MODEL",
    image: "/images/7701a.png",
    capacity: "10 mg – 600 g",
    videoUrl: "",
    description:
      "A compact gold analysis solution designed for businesses that prefer a smaller machine footprint.",
    features: [
      "10 mg – 600 g weighing capacity",
      "Compact machine design",
    ],
  },
];

export default function OurProducts() {
  const [activeProductId, setActiveProductId] = useState(products[0].id);

  const activeProduct = products.find(
    (product) => product.id === activeProductId
  );

  return (
    <section className="products-section" id="products">
      <div className="products-container">
        {/* Section Heading */}
        <div className="products-heading">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            THE AURUM COLLECTION
          </div>

          <h2>
            Precision for every
            <br />
            <span>business requirement.</span>
          </h2>

          <p>
            Explore the AURUM range of gold purity analyzers.
            Find the right machine for your business.
          </p>
        </div>

        {/* Product Selector */}
        <div
          className="product-selector"
          role="group"
          aria-label="Select a product model"
        >
          {products.map((product) => {
            const isActive = activeProductId === product.id;

            return (
              <button
                key={product.id}
                type="button"
                className={`product-selector-item ${
                  isActive ? "active" : ""
                }`}
                onClick={() => setActiveProductId(product.id)}
                aria-pressed={isActive}
              >
                <span className="selector-number">
                  {product.id}
                </span>

                <span className="selector-info">
                  <strong>{product.name}</strong>
                  <small>{product.category}</small>
                </span>

                <span className="selector-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Showcase */}
        <div className="products-showcase">
          {/* Product Image */}
          <div className="products-image-area">
            <div className="products-image-glow" />

            <img
              key={activeProduct.id}
              src={activeProduct.image}
              alt={activeProduct.name}
              className="selected-product-image"
            />

            <div className="product-image-caption">
              <span className="label-dot" />
              {activeProduct.name}
            </div>
          </div>

          {/* Product Details */}
          <div className="products-details">
            <span className="product-category">
              {activeProduct.category}
            </span>

            <h3>{activeProduct.name}</h3>

            <p className="product-description">
              {activeProduct.description}
            </p>

            {/* Weighing Capacity */}
            <div className="product-capacity">
              <span>WEIGHING CAPACITY</span>
              <strong>{activeProduct.capacity}</strong>
            </div>

            {/* Features */}
            <div className="product-features">
              <span className="features-heading">
                KEY FEATURES
              </span>

              {activeProduct.features.map((feature, index) => (
                <div className="product-feature" key={index}>
                  <span className="feature-check" aria-hidden="true">
                    ✦
                  </span>
                  {feature}
                </div>
              ))}
            </div>

            {/* Product Actions */}
            <div className="product-actions">
              <a
                href="#contact"
                className="product-enquiry-button"
              >
                Enquire about this model
                <span aria-hidden="true">↗</span>
              </a>

              {activeProduct.videoUrl && (
                <a
                  href={activeProduct.videoUrl}
                  className="product-video-button"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${activeProduct.name} product video on YouTube`}
                >
                  <i
                    className="fab fa-youtube"
                    aria-hidden="true"
                  />
                  Watch product video
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
