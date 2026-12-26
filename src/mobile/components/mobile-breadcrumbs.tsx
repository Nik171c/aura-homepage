import { ChevronLeft, ChevronRight } from "lucide-react";

import "./mobile-breadcrumbs.css";

type MobileBreadcrumbsProps = {
  page: "catalog" | "product";
  productName?: string;
};

export default function MobileBreadcrumbs({
  page,
  productName,
}: MobileBreadcrumbsProps) {
  const isProduct = page === "product";

  const catalogPath = "/collections/bedding";

  const backPath = isProduct ? catalogPath : "/";

  return (
    <nav className="mobile-breadcrumbs" aria-label="Breadcrumb">
      {/* BACK BUTTON */}

      <a
        href={backPath}
        className="mobile-breadcrumbs-back"
        aria-label={isProduct ? "Back to catalog" : "Back to homepage"}
      >
        <ChevronLeft size={19} strokeWidth={1.5} />
      </a>

      {/* HOME */}

      <a href="/" className="mobile-breadcrumbs-link">
        Home
      </a>

      <ChevronRight
        size={13}
        strokeWidth={1.3}
        className="mobile-breadcrumbs-separator"
      />

      {/* CATALOG */}

      {isProduct ? (
        <a href={catalogPath} className="mobile-breadcrumbs-link">
          All Bed Linen
        </a>
      ) : (
        <span className="mobile-breadcrumbs-current" aria-current="page">
          All Bed Linen
        </span>
      )}

      {/* PRODUCT NAME */}

      {isProduct && (
        <>
          <ChevronRight
            size={13}
            strokeWidth={1.3}
            className="mobile-breadcrumbs-separator"
          />

          <span className="mobile-breadcrumbs-current" aria-current="page">
            {productName || "Product"}
          </span>
        </>
      )}
    </nav>
  );
}
