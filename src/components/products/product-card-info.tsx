import { useState } from "react";
import { Heart } from "lucide-react";

import "./recently-viewed.css";

type Props = {
  name: string;
  description: string;
  price: string;
  rating?: number;
  reviews?: number;
  href?: string;
  showFavorite?: boolean;
};

export default function ProductCardInfo({
  name,
  description,
  price,
  rating,
  reviews,
  href,
  showFavorite = false,
}: Props) {
  const [isFavorite, setIsFavorite] = useState(false);

  const stars = Math.max(0, Math.min(5, Math.round(rating ?? 0)));

  return (
    <div
      className="recently-viewed-info"
      style={{
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
      }}
    >
      {/* PRODUCT NAME */}

      {href ? (
        <a
          href={href}
          className="recently-viewed-name"
          onClick={(event) => event.stopPropagation()}
        >
          {name}
        </a>
      ) : (
        <span className="recently-viewed-name">{name}</span>
      )}

      {/* DESCRIPTION */}

      <p>{description}</p>

      {/* PRICE */}

      <div className="recently-viewed-price">
        {price} <span>NOK</span>
      </div>

      {/* RATING AND FAVORITE */}

      <div
        className="recently-viewed-bottom"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          marginTop: "6px",
          gap: "10px",
        }}
      >
        {rating !== undefined && reviews !== undefined ? (
          <div
            className="recently-viewed-rating"
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "5px",
              margin: 0,
              whiteSpace: "nowrap",
            }}
            aria-label={`${stars} out of 5 stars, ${reviews} reviews`}
          >
            <span className="rating-stars" aria-hidden="true">
              {"★".repeat(stars)}
              {"☆".repeat(5 - stars)}
            </span>

            <span className="rating-reviews">({reviews})</span>
          </div>
        ) : (
          <span aria-hidden="true" />
        )}

        {/* FAVORITE BUTTON */}

        {showFavorite && (
          <button
            type="button"
            className="recently-viewed-favorite"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: "auto",
              flexShrink: 0,
              width: "24px",
              height: "24px",
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "#201b17",
            }}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${name} from favorites`
                : `Add ${name} to favorites`
            }
            onClick={(event) => {
              event.stopPropagation();

              setIsFavorite((previous) => !previous);
            }}
          >
            <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        )}
      </div>
    </div>
  );
}
