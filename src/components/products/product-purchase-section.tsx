import { useState } from "react";
import { ArrowRight, ChevronDown, Plus, Minus } from "lucide-react";
import "./product-purchase-section.css";

type ProductPurchaseSectionProps = {
  image: string;
  productName: string;
};

const accordionItems = [
  {
    title: "Material",
    content:
      "Made from premium 100% Egyptian cotton. Soft, breathable and designed for exceptional comfort.",
  },
  {
    title: "Care",
    content:
      "Machine wash according to the care label. Use a gentle detergent and avoid harsh bleaching agents.",
  },
  {
    title: "Payment",
    content:
      "Contact our team for commercial pricing, payment terms and business orders.",
  },
  {
    title: "Delivery",
    content:
      "Delivery options and lead times are confirmed individually for each order.",
  },
  {
    title: "Need assistance?",
    content:
      "Our team is happy to help with product selection, sizes and commercial enquiries.",
  },
];

export default function ProductPurchaseSection({
  image,
  productName,
}: ProductPurchaseSectionProps) {
  const [size, setSize] = useState("200 × 220 cm");
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  const handleOffer = () => {
    window.dispatchEvent(
      new CustomEvent("sova:request-offer", {
        detail: { productName, size, quantity },
      }),
    );
  };

  return (
    <section className="purchase-section">
      {/* LEFT: PRODUCT IMAGE */}
      <div className="purchase-image-wrapper">
        <img src={image} alt={productName} className="purchase-main-image" />
      </div>

      {/* RIGHT: PURCHASE PANEL */}
      <div className="purchase-panel">
        {/* SIZE */}
        <div className="purchase-field">
          <label htmlFor="product-size">Select size</label>

          <div className="purchase-select-wrapper">
            <select
              id="product-size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option>200 × 220 cm</option>
              <option>220 × 240 cm</option>
              <option>240 × 220 cm</option>
              <option>260 × 240 cm</option>
            </select>

            <ChevronDown size={17} />
          </div>
        </div>

        {/* QUANTITY */}
        <div className="purchase-quantity">
          <span>Quantity</span>

          <div className="quantity-controls">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              <Minus size={15} />
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              <Plus size={15} />
            </button>
          </div>

          <span>sets</span>
        </div>

        {/* COMMERCIAL OFFER */}
        <button
          type="button"
          className="purchase-offer-button"
          onClick={handleOffer}
        >
          <span>Request Commercial Offer</span>
          <ArrowRight size={19} />
        </button>

        {/* ACCORDION */}
        <div className="purchase-accordion">
          {accordionItems.map((item) => {
            const isOpen = activeAccordion === item.title;

            return (
              <div
                className={`purchase-accordion-item ${isOpen ? "open" : ""}`}
                key={item.title}
              >
                <button
                  type="button"
                  className="purchase-accordion-trigger"
                  onClick={() => setActiveAccordion(isOpen ? null : item.title)}
                  aria-expanded={isOpen}
                >
                  <span>{item.title}</span>

                  {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                </button>

                {isOpen && (
                  <div className="purchase-accordion-content">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
