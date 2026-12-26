import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import { ChevronDown, ShoppingBag, X } from "lucide-react";

import "./sticky-purchase-bar.css";

/* =========================================
   PRODUCT TYPES
========================================= */

export type OrderProduct = {
  id: string | number;
  name: string;
  image: string;
  unitPrice: number;
  sizes: readonly string[];
  isSet?: boolean;
};

/* =========================================
   PRODUCT ROW
========================================= */

type Row = {
  product: OrderProduct;
  qty: number[];
};

/* =========================================
   ORDER TYPES
========================================= */

export type Order = {
  items: {
    id: string | number;
    name: string;
    size: string;
    quantity: number;
    unitPrice: number;
  }[];

  total: number;
};

type Action = (order: Order) => void | Promise<void>;

/* =========================================
   HELPERS
========================================= */

const key = (product: OrderProduct) => String(product.id);

/* PRICE FORMAT */

const money = (value: number) =>
  new Intl.NumberFormat("nb-NO", {
    maximumFractionDigits: 2,
  }).format(value) + " kr";

/* TOTAL QUANTITY */

const count = (quantities: number[]) =>
  quantities.reduce((sum, quantity) => sum + quantity, 0);

/* =========================================
   CREATE PRODUCT ROW
========================================= */

function newRow(product: OrderProduct, size = product.sizes[0]): Row {
  if (
    !product.sizes.includes(size) ||
    !Number.isFinite(product.unitPrice) ||
    product.unitPrice < 0
  ) {
    throw new Error("Invalid size or price: " + product.name);
  }

  return {
    product,

    qty: product.sizes.map((item) => Number(item === size)),
  };
}

/* =========================================
   PURCHASE BAR HOOK
========================================= */

export function usePurchaseBar(main: OrderProduct, initialSize?: string) {
  /* MAIN PRODUCT ALWAYS FIRST */

  const [rows, setRows] = useState<Row[]>(() => [newRow(main, initialSize)]);

  /* =========================================
     ADD EXTRA PRODUCT
  ========================================= */

  function addExtraItem(product: OrderProduct, size = product.sizes[0]) {
    const added = newRow(product, size);

    setRows((prev) => {
      const found = prev.find((row) => key(row.product) === key(product));

      /* NEW PRODUCT */

      if (!found) {
        return [...prev, added];
      }

      /* CHECK AVAILABLE SIZES */

      if (!found.product.sizes.includes(size)) {
        throw new Error("Inconsistent sizes for " + product.name);
      }

      /* INCREASE EXISTING PRODUCT QUANTITY */

      return prev.map((row) =>
        row === found
          ? {
              ...row,

              qty: row.qty.map((quantity, index) =>
                row.product.sizes[index] === size ? quantity + 1 : quantity,
              ),
            }
          : row,
      );
    });
  }

  /* =========================================
     APPLY SELECTED QUANTITIES
  ========================================= */

  function apply(row: Row) {
    setRows((prev) =>
      prev.map((item) => (key(item.product) === key(row.product) ? row : item)),
    );
  }

  /* =========================================
     REMOVE EXTRA PRODUCT
  ========================================= */

  function remove(id: string) {
    setRows((prev) =>
      prev.filter((row, index) => index === 0 || key(row.product) !== id),
    );
  }

  return {
    rows,
    addExtraItem,
    apply,
    remove,
  };
}

/* =========================================
   PURCHASE BAR TYPE
========================================= */

type Bar = ReturnType<typeof usePurchaseBar>;

/* =========================================
   SIZE AND QUANTITY MODAL
========================================= */

type EditorProps = {
  row: Row;
  close: () => void;
  apply: Bar["apply"];
};

function Editor({ row, close, apply }: EditorProps) {
  const ref = useRef<HTMLDialogElement>(null);

  const [qty, setQty] = useState<number[]>(row.qty);

  const product = row.product;

  /* OPEN MODAL */

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    element.showModal();

    return () => {
      element.close();
    };
  }, []);

  /* =========================================
     CHANGE QUANTITY
  ========================================= */

  function change(index: number, value: number) {
    if (!Number.isSafeInteger(value) || value < 0) {
      return;
    }

    setQty((old) =>
      old.map((quantity, itemIndex) =>
        index === itemIndex ? value : quantity,
      ),
    );
  }

  /* =========================================
     MODAL CONTENT
  ========================================= */

  return createPortal(
    <dialog
      ref={ref}
      className="apb-modal"
      aria-label="Customize your order"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          close();
        }
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (count(qty) > 0) {
            apply({
              product,
              qty,
            });

            close();
          }
        }}
      >
        {/* MODAL HEADER */}

        <header>
          Customize your order
          <button type="button" aria-label="Close" onClick={close}>
            <X size={19} strokeWidth={1.5} />
          </button>
        </header>

        {/* CURRENT PRODUCT NAME */}

        <strong>{product.name}</strong>

        {/* =====================================
            AVAILABLE SIZES
        ===================================== */}

        {product.sizes.map((size, index) => (
          <div className="apb-size" key={size}>
            {/* SIZE — LEFT */}

            <span>{size}</span>

            {/* QUANTITY — RIGHT */}

            <div>
              {/* MINUS */}

              <button
                type="button"
                aria-label={`Decrease ${size}`}
                disabled={qty[index] === 0}
                onClick={() => change(index, qty[index] - 1)}
              >
                −
              </button>

              {/* QUANTITY INPUT */}

              <input
                type="number"
                min="0"
                step="1"
                placeholder="0"
                aria-label={`Quantity ${size}`}
                value={qty[index] || ""}
                onFocus={(e) => e.target.select()}
                onChange={(e) => change(index, Number(e.target.value))}
              />

              {/* PLUS */}

              <button
                type="button"
                aria-label={`Increase ${size}`}
                onClick={() => change(index, qty[index] + 1)}
              >
                +
              </button>
            </div>
          </div>
        ))}

        {/* =====================================
            TOTAL PRODUCT QUANTITY
        ===================================== */}

        <div className="apb-size">
          <b>Total</b>

          <b>
            {count(qty)}{" "}
            {product.isSet ? (count(qty) === 1 ? "set" : "sets") : "pcs."}
          </b>
        </div>

        {/* =====================================
            APPLY SELECTION
        ===================================== */}

        <button type="submit" className="apb-gold" disabled={count(qty) === 0}>
          Apply selection
        </button>
      </form>
    </dialog>,

    document.body,
  );
}

/* =========================================
   STICKY PURCHASE BAR PROPS
========================================= */

type StickyPurchaseBarProps = {
  bar: Bar;
  onBuyNow: Action;
  onAddToCart: Action;
};

/* =========================================
   STICKY PURCHASE BAR
========================================= */

export default function StickyPurchaseBar({
  bar,
  onBuyNow,
  onAddToCart,
}: StickyPurchaseBarProps) {
  /* =========================================
     STATE
  ========================================= */

  const [editing, setEditing] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState(false);
  /* =========================================
   HIDE PANEL BEFORE RECENTLY VIEWED
========================================= */

  const [hidePurchaseBar, setHidePurchaseBar] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const recentlyViewed = document.querySelector<HTMLElement>(
        ".recently-viewed-section",
      );

      const footer = document.querySelector<HTMLElement>("footer");

      const target = recentlyViewed || footer;

      if (!target) {
        setHidePurchaseBar(false);
        return;
      }

      const targetTop = target.getBoundingClientRect().top;

      const screenHeight = window.innerHeight;

      // Скрываем панель за 100 px до раздела

      const hideOffset = 100;

      setHidePurchaseBar(targetTop <= screenHeight + hideOffset);
    };

    updateVisibility();

    window.addEventListener("scroll", updateVisibility, {
      passive: true,
      capture: true,
    });

    window.addEventListener("resize", updateVisibility);

    const resizeObserver = new ResizeObserver(updateVisibility);

    resizeObserver.observe(document.body);

    const mutationObserver = new MutationObserver(updateVisibility);

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });
    /* =========================================
   HIDE PURCHASE BAR
========================================= */

    return () => {
      window.removeEventListener("scroll", updateVisibility, true);

      window.removeEventListener("resize", updateVisibility);

      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  /* =========================================
     ACTIVE PRODUCT
  ========================================= */

  const active = bar.rows.find((row) => key(row.product) === editing);

  /* =========================================
     CREATE ORDER ITEMS
  ========================================= */

  const items = bar.rows.flatMap(({ product, qty }) =>
    product.sizes.flatMap((size, index) =>
      qty[index] > 0
        ? [
            {
              id: product.id,
              name: product.name,

              unitPrice: product.unitPrice,

              size,

              quantity: qty[index],
            },
          ]
        : [],
    ),
  );

  /* =========================================
     TOTAL ORDER PRICE
  ========================================= */

  const total =
    items.reduce(
      (sum, item) => sum + Math.round(item.unitPrice * 100) * item.quantity,

      0,
    ) / 100;

  /* =========================================
     BUY NOW / ADD TO CART
  ========================================= */

  async function submit(action: Action) {
    if (busy) return;

    setBusy(true);

    setError(false);

    try {
      await action({
        items,
        total,
      });
    } catch (error) {
      console.error("Purchase action failed:", error);

      setError(true);
    } finally {
      setBusy(false);
    }
  }
  if (hidePurchaseBar) {
    return null;
  }

  /* =========================================
     RENDER
  ========================================= */

  return (
    <>
      {/* =====================================
          STICKY PANEL
      ===================================== */}
      <div className="apb" role="region" aria-label="Purchase options">
        {/* =====================================
            PRODUCT LIST
        ===================================== */}

        <div className="apb-list">
          {bar.rows.map(({ product, qty }, index) => (
            <div className="apb-row" key={key(product)}>
              {/* =================================
                    PRODUCT IMAGE
                ================================= */}

              <img src={product.image} alt={product.name} />

              {/* =================================
                    PRODUCT NAME AND UNIT PRICE
                ================================= */}

              <div>
                {product.name}

                <b>{money(product.unitPrice)}</b>
              </div>

              {/* =================================
                    SELECTED SIZES AND QUANTITIES
                ================================= */}

              <button
                type="button"
                className="apb-summary"
                aria-haspopup="dialog"
                aria-expanded={editing === key(product)}
                disabled={busy}
                onClick={() => setEditing(key(product))}
              >
                {/* SELECTED SIZES */}

                {product.sizes
                  .flatMap((size, sizeIndex) =>
                    qty[sizeIndex] > 0 ? [`${size} × ${qty[sizeIndex]}`] : [],
                  )
                  .join(" · ")}

                {/* TOTAL NUMBER OF ITEMS */}

                <small>
                  {count(qty)}{" "}
                  {product.isSet ? (count(qty) === 1 ? "set" : "sets") : "pcs."}
                </small>

                <ChevronDown size={16} strokeWidth={1.5} />
              </button>

              {/* =================================
                    REMOVE EXTRA PRODUCT
                ================================= */}

              {index > 0 && (
                <button
                  type="button"
                  className="apb-remove"
                  disabled={busy}
                  aria-label={`Remove ${product.name}`}
                  onClick={() => bar.remove(key(product))}
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* =====================================
            TOTAL AND PURCHASE BUTTONS
        ===================================== */}

        <div className="apb-actions">
          {/* TOTAL PRICE */}

          <div aria-live="polite">
            Total
            <b>{money(total)}</b>
          </div>

          {/* BUY IN 1 CLICK */}

          <button
            type="button"
            disabled={busy}
            className="apb-gold"
            onClick={() => submit(onBuyNow)}
          >
            Buy in 1 Click
          </button>

          {/* ADD TO CART */}

          <button
            type="button"
            disabled={busy}
            onClick={() => submit(onAddToCart)}
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
            Add to Cart
          </button>

          {/* ERROR MESSAGE */}

          {error && (
            <small role="alert">
              Could not complete this action. Please try again.
            </small>
          )}
        </div>
      </div>

      {/* =====================================
          SIZE AND QUANTITY MODAL
      ===================================== */}

      {active && (
        <Editor
          key={editing}
          row={active}
          apply={bar.apply}
          close={() => setEditing(null)}
        />
      )}
    </>
  );
}
