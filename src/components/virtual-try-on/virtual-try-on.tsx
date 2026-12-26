import { useEffect, useRef, useState } from "react";

import { X, Upload, Plus, Minus, ArrowLeft } from "lucide-react";

import "./virtual-try-on.css";

/* =========================================
   TYPES
========================================= */

type EmbroiderySettings = {
  design: string;
  initials: string;
  colour: string;
  placement: string;
  cm: number;
  logo: string;
  count: number;
};

export type StudioOrder = {
  name: string;
  size: string;
  quantity: number;
  total: number;
  embroidery: EmbroiderySettings | null;
};

type VirtualTryOnProps = {
  onClose: () => void;
  onAdd: (order: StudioOrder) => void;
};

/* =========================================
   STEPS
========================================= */

const steps = ["Room", "Collection", "Personalise", "Preview", "Order"];

/* =========================================
   BEDDING COLLECTIONS
========================================= */

const collections = [
  {
    id: 0,
    name: "Botanical Blue",
    price: 2490,
  },
  {
    id: 1,
    name: "Classic Grey",
    price: 2490,
  },
  {
    id: 2,
    name: "Nordic White",
    price: 2490,
  },
];

const beddingSizes = ["150 × 220 cm", "200 × 220 cm", "220 × 240 cm"];

/* =========================================
   EMBROIDERY DESIGNS
========================================= */

const designs = [
  {
    id: 0,
    name: "Classic",
    preview: "A",
  },
  {
    id: 1,
    name: "Monogram",
    preview: "A.B",
  },
  {
    id: 2,
    name: "Botanical",
    preview: "❧",
  },
  {
    id: 3,
    name: "Logo",
    preview: "♢",
  },
];

const threadColours = [
  {
    name: "Ivory",
    value: "#fffaf0",
  },
  {
    name: "Linen",
    value: "#cabca8",
  },
  {
    name: "Champagne",
    value: "#bb904d",
  },
  {
    name: "Taupe",
    value: "#998573",
  },
  {
    name: "Blue",
    value: "#607c97",
  },
  {
    name: "Espresso",
    value: "#493427",
  },
];

const placements = [
  "Top left",
  "Top right",
  "Centre",
  "Bottom left",
  "Bottom right",
];

const embroiderySizes = [3, 5, 8];

const EMBROIDERY_PRICE = 350;
const PILLOWCASES_PER_SET = 2;

/* =========================================
   PRICE FORMAT
========================================= */

const formatPrice = (value: number) => `${value.toLocaleString("en-US")} NOK`;

/* =========================================
   MAIN COMPONENT
========================================= */

export default function VirtualTryOn({ onClose, onAdd }: VirtualTryOnProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const roomInputRef = useRef<HTMLInputElement>(null);

  /* CURRENT STEP */

  const [step, setStep] = useState(0);

  /* ROOM */

  const [roomPhoto, setRoomPhoto] = useState("");

  /* COLLECTION */

  const [selectedCollection, setSelectedCollection] = useState(0);

  const [selectedSize, setSelectedSize] = useState("200 × 220 cm");

  /* EMBROIDERY */

  const [embroideryEnabled, setEmbroideryEnabled] = useState(false);

  const [selectedDesign, setSelectedDesign] = useState(1);

  const [initials, setInitials] = useState("H.K");

  const [selectedColour, setSelectedColour] = useState(threadColours[2]);

  const [embroiderySize, setEmbroiderySize] = useState(5);

  const [placement, setPlacement] = useState(4);

  const [logo, setLogo] = useState("");

  /* ORDER */

  const [quantity, setQuantity] = useState(1);

  /* BEFORE / AFTER */

  const [comparison, setComparison] = useState(50);

  /* MESSAGES */

  const [error, setError] = useState("");

  const [saved, setSaved] = useState(false);

  /* =========================================
     OPEN MODAL
  ========================================= */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      dialog.close();

      document.body.style.overflow = previousOverflow;
    };
  }, []);

  /* =========================================
     STEP NAVIGATION
  ========================================= */

  const goToStep = (nextStep: number) => {
    setError("");
    setSaved(false);
    setStep(nextStep);

    dialogRef.current?.scrollTo({
      top: 0,
    });
  };

  const goBack = () => {
    if (step === 3 && !embroideryEnabled) {
      goToStep(1);
      return;
    }

    goToStep(Math.max(0, step - 1));
  };

  /* =========================================
     UPLOAD ROOM PHOTO / LOGO
  ========================================= */

  const handleUpload = (file?: File, isLogo = false) => {
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Maximum file size is 10 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        return;
      }

      const image = new Image();

      image.onload = () => {
        if (isLogo) {
          setLogo(image.src);
        } else {
          setRoomPhoto(image.src);
        }

        setError("");
      };

      image.onerror = () => {
        setError("Invalid image.");
      };

      image.src = reader.result;
    };

    reader.onerror = () => {
      setError("Unable to read this file.");
    };

    reader.readAsDataURL(file);
  };

  /* =========================================
     EMBROIDERY SWITCH

     OFF — NORMAL COLLECTION
     ON  — OPEN PERSONALISATION
  ========================================= */

  const handleEmbroideryToggle = () => {
    const nextValue = !embroideryEnabled;

    setEmbroideryEnabled(nextValue);

    if (nextValue) {
      goToStep(2);
    }
  };

  /* =========================================
     EMBROIDERY VALIDATION
  ========================================= */

  const embroideryValid =
    selectedDesign === 3
      ? Boolean(logo)
      : selectedDesign === 2 || Boolean(initials.trim());

  /* =========================================
     PRICE CALCULATION
  ========================================= */

  const collection = collections[selectedCollection];

  const beddingTotal = collection.price * quantity;

  const embroideryTotal = embroideryEnabled
    ? EMBROIDERY_PRICE * PILLOWCASES_PER_SET * quantity
    : 0;

  const totalPrice = beddingTotal + embroideryTotal;

  /* =========================================
     ORDER DATA
  ========================================= */

  const order: StudioOrder = {
    name: `${collection.name} Bedding Set`,

    size: selectedSize,

    quantity,

    total: totalPrice,

    embroidery: embroideryEnabled
      ? {
          design: designs[selectedDesign].name,

          initials: selectedDesign < 2 ? initials.trim() : "",

          colour: selectedColour.name,

          placement: placements[placement],

          cm: embroiderySize,

          logo: selectedDesign === 3 ? logo : "",

          count: PILLOWCASES_PER_SET * quantity,
        }
      : null,
  };

  /* =========================================
     SAVE DESIGN
  ========================================= */

  const saveDesign = () => {
    try {
      sessionStorage.setItem("aura-studio-design", JSON.stringify(order));

      setSaved(true);
    } catch {
      setError("Unable to save this design.");
    }
  };

  /* =========================================
     EMBROIDERY PREVIEW
  ========================================= */

  const embroideryPreview = (
    <span
      className={`studio-monogram studio-design-${selectedDesign}`}
      style={{
        color: selectedColour.value,
        fontSize: `${embroiderySize * 1.9}cqw`,
      }}
    >
      {selectedDesign === 3 ? (
        logo ? (
          <img src={logo} alt="Your logo" />
        ) : (
          "Logo"
        )
      ) : selectedDesign === 2 ? (
        "❧"
      ) : (
        initials
      )}
    </span>
  );

  /* =========================================
     ROOM IMAGES
  ========================================= */

  const originalRoom = roomPhoto ? (
    <img src={roomPhoto} alt="Your bedroom" className="studio-uploaded-photo" />
  ) : (
    <div className="studio-scene studio-fabric-1" />
  );

  const selectedRoom = (
    <div className={`studio-scene studio-fabric-${selectedCollection}`} />
  );

  /* =========================================
     RENDER
  ========================================= */

  return (
    <dialog
      ref={dialogRef}
      className="aura-studio"
      aria-label="AURA Design Studio"
      onCancel={onClose}
    >
      {/* =====================================
          HEADER
      ===================================== */}

      <div className="studio-header">
        <div className="studio-logo">AURA</div>

        <nav className="studio-navigation">
          {steps.map((name, index) => (
            <button
              key={name}
              type="button"
              className={step === index ? "active" : ""}
              disabled={index > step || (index === 2 && !embroideryEnabled)}
              aria-current={step === index ? "step" : undefined}
              onClick={() => goToStep(index)}
            >
              {name}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="studio-close"
          onClick={onClose}
          aria-label="Close Design Studio"
        >
          <X size={24} strokeWidth={1.3} />
        </button>
      </div>

      {/* =====================================
          MAIN LAYOUT
      ===================================== */}

      <div className="studio-layout" key={step}>
        {/* ===================================
            LEFT — VISUAL PREVIEW
        =================================== */}

        <div className="studio-visual">
          {/* STEP 1 — ROOM */}

          {step === 0 && originalRoom}

          {/* STEP 2 — COLLECTION */}

          {step === 1 && selectedRoom}

          {/* STEP 3 — EMBROIDERY */}

          {step === 2 && (
            <div className={`studio-pillow studio-placement-${placement}`}>
              {embroideryPreview}
            </div>
          )}

          {/* STEP 4 — BEFORE / AFTER */}

          {step === 3 && (
            <>
              {selectedRoom}

              <div
                className="studio-before-image"
                style={{
                  clipPath: `inset(0 ${100 - comparison}% 0 0)`,
                }}
              >
                {originalRoom}
              </div>

              <div
                className="studio-comparison-line"
                style={{
                  left: `${comparison}%`,
                }}
              >
                <span>‹ ›</span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={comparison}
                className="studio-comparison-input"
                aria-label="Compare room images"
                onChange={(e) => setComparison(Number(e.target.value))}
              />

              <span className="studio-before-label">
                {roomPhoto ? "Your room" : "Before"}
              </span>

              <span className="studio-after-label">
                {roomPhoto ? "Sample room" : "After"}
              </span>
            </>
          )}

          {/* STEP 5 — ORDER */}

          {step === 4 && selectedRoom}

          {/* EMBROIDERY DETAIL */}

          {embroideryEnabled && step >= 3 && (
            <div
              className={`studio-pillow studio-detail studio-placement-${placement}`}
            >
              {embroideryPreview}
            </div>
          )}
        </div>

        {/* ===================================
            RIGHT — SETTINGS
        =================================== */}

        <div className="studio-settings">
          {/* =================================
              STEP 1 — TRY IN YOUR ROOM
          ================================= */}

          {step === 0 && (
            <>
              <h2>Try in your room</h2>

              <p>See how our bedding looks in your own space.</p>

              <input
                ref={roomInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={(e) => {
                  handleUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />

              <button
                type="button"
                className="studio-upload"
                onClick={() => roomInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();

                  handleUpload(e.dataTransfer.files[0]);
                }}
              >
                <Upload size={36} strokeWidth={1.2} />

                <strong>{roomPhoto ? "Change photo" : "Upload photo"}</strong>

                <span>
                  Drag and drop a photo here,
                  <br />
                  or click to browse
                </span>

                <small>JPG, PNG or WEBP · Max 10 MB</small>
              </button>

              {roomPhoto && (
                <button
                  type="button"
                  className="studio-text-button"
                  onClick={() => setRoomPhoto("")}
                >
                  Remove photo
                </button>
              )}

              <button
                type="button"
                className="studio-outline"
                onClick={() => {
                  setRoomPhoto("");
                  goToStep(1);
                }}
              >
                Use sample room
              </button>

              <button
                type="button"
                className="studio-primary"
                onClick={() => goToStep(1)}
              >
                Continue
              </button>
            </>
          )}

          {/* =================================
              STEP 2 — CHOOSE YOUR BEDDING
          ================================= */}

          {step === 1 && (
            <>
              <h2>Choose your bedding</h2>

              <p>Select a design and customise your set.</p>

              <div className="studio-collections">
                {collections.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`studio-collection ${
                      selectedCollection === item.id ? "selected" : ""
                    }`}
                    onClick={() => setSelectedCollection(item.id)}
                    aria-pressed={selectedCollection === item.id}
                  >
                    <span
                      className={`studio-swatch studio-fabric-${item.id}`}
                    />

                    <span>{item.name}</span>
                  </button>
                ))}
              </div>

              <label className="studio-field">
                <strong>Size</strong>

                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                >
                  {beddingSizes.map((size) => (
                    <option key={size}>{size}</option>
                  ))}
                </select>
              </label>

              {/* PERSONAL EMBROIDERY SWITCH */}

              <div className="studio-embroidery-section">
                <button
                  type="button"
                  role="switch"
                  aria-checked={embroideryEnabled}
                  className="studio-switch-row"
                  onClick={handleEmbroideryToggle}
                >
                  <strong>Personal embroidery</strong>

                  <span
                    className={`studio-switch ${
                      embroideryEnabled ? "enabled" : ""
                    }`}
                  >
                    <span />
                  </span>

                  <span>{embroideryEnabled ? "ON" : "OFF"}</span>
                </button>

                <p>Add a personal touch with embroidery.</p>

                <small>From NOK 350 per pillowcase</small>
              </div>

              {embroideryEnabled && (
                <button
                  type="button"
                  className="studio-outline"
                  onClick={() => goToStep(2)}
                >
                  Edit embroidery
                </button>
              )}

              <button
                type="button"
                className="studio-primary"
                disabled={embroideryEnabled && !embroideryValid}
                onClick={() => goToStep(3)}
              >
                Preview room
              </button>
            </>
          )}

          {/* =================================
              STEP 3 — MAKE IT YOURS
              МАКЕТ №5
          ================================= */}

          {step === 2 && (
            <>
              <h2>Make it yours</h2>

              <strong>Pillowcase</strong>

              {/* EMBROIDERY DESIGNS */}

              <div className="studio-designs">
                {designs.map((design) => (
                  <button
                    type="button"
                    key={design.id}
                    className={`studio-design ${
                      selectedDesign === design.id ? "selected" : ""
                    }`}
                    aria-pressed={selectedDesign === design.id}
                    onClick={() => setSelectedDesign(design.id)}
                  >
                    <span
                      className={`studio-design-symbol studio-design-${design.id}`}
                    >
                      {design.preview}
                    </span>

                    <small>{design.name}</small>
                  </button>
                ))}
              </div>

              {/* INITIALS */}

              {selectedDesign < 2 && (
                <label className="studio-field">
                  <strong>Initials</strong>

                  <input
                    type="text"
                    maxLength={5}
                    placeholder="H.K"
                    value={initials}
                    onChange={(e) => setInitials(e.target.value.toUpperCase())}
                  />
                </label>
              )}

              {/* HOTEL LOGO */}

              {selectedDesign === 3 && (
                <label className="studio-field">
                  <strong>Upload your logo</strong>

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleUpload(e.target.files?.[0], true)}
                  />
                </label>
              )}

              {/* THREAD COLOUR */}

              {selectedDesign !== 3 && (
                <div className="studio-thread">
                  <strong>Thread colour</strong>

                  <div className="studio-colours">
                    {threadColours.map((colour) => (
                      <button
                        type="button"
                        key={colour.name}
                        className={`studio-colour ${
                          selectedColour.name === colour.name ? "selected" : ""
                        }`}
                        onClick={() => setSelectedColour(colour)}
                        aria-pressed={selectedColour.name === colour.name}
                      >
                        <span
                          style={{
                            backgroundColor: colour.value,
                          }}
                        />

                        <small>{colour.name}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SIZE AND PLACEMENT */}

              <div className="studio-two-fields">
                <label className="studio-field">
                  <strong>Size</strong>

                  <select
                    value={embroiderySize}
                    onChange={(e) => setEmbroiderySize(Number(e.target.value))}
                  >
                    {embroiderySizes.map((size) => (
                      <option key={size} value={size}>
                        {size} cm
                      </option>
                    ))}
                  </select>
                </label>

                <label className="studio-field">
                  <strong>Placement</strong>

                  <select
                    value={placement}
                    onChange={(e) => setPlacement(Number(e.target.value))}
                  >
                    {placements.map((item, index) => (
                      <option key={item} value={index}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="studio-price-row">
                <span>Embroidery × 2</span>

                <strong>{formatPrice(EMBROIDERY_PRICE * 2)}</strong>
              </div>

              <button
                type="button"
                className="studio-primary"
                disabled={!embroideryValid}
                onClick={() => goToStep(3)}
              >
                Apply embroidery
              </button>

              <button
                type="button"
                className="studio-text-button"
                onClick={() => {
                  setEmbroideryEnabled(false);
                  goToStep(1);
                }}
              >
                Continue without embroidery
              </button>
            </>
          )}

          {/* =================================
              STEP 4 — PREVIEW
          ================================= */}

          {step === 3 && (
            <>
              <h2>Your preview</h2>

              <div className="studio-order-product">
                <span
                  className={`studio-swatch studio-fabric-${selectedCollection}`}
                />

                <div>
                  <strong>{collection.name}</strong>

                  <p>Duvet & pillowcase set</p>

                  <small>{selectedSize}</small>
                </div>
              </div>

              {embroideryEnabled && (
                <div className="studio-order-product">
                  <div className="studio-mini-monogram">
                    {embroideryPreview}
                  </div>

                  <div>
                    <strong>Pillowcase × 2</strong>

                    <p>{designs[selectedDesign].name}</p>

                    <small>
                      {selectedDesign === 3
                        ? "Custom logo"
                        : `${selectedColour.name} · ${embroiderySize} cm`}
                    </small>
                  </div>
                </div>
              )}

              <button
                type="button"
                className="studio-outline"
                onClick={() => goToStep(1)}
              >
                Change collection
              </button>

              {embroideryEnabled && (
                <button
                  type="button"
                  className="studio-outline"
                  onClick={() => goToStep(2)}
                >
                  Edit embroidery
                </button>
              )}

              <button
                type="button"
                className="studio-primary"
                onClick={() => goToStep(4)}
              >
                Review order
              </button>
            </>
          )}

          {/* =================================
              STEP 5 — YOUR ORDER
          ================================= */}

          {step === 4 && (
            <>
              <h2>Your order</h2>

              <p>Review your selection and add it to your cart.</p>

              <div className="studio-order-product">
                <span
                  className={`studio-swatch studio-fabric-${selectedCollection}`}
                />

                <div>
                  <strong>{collection.name}</strong>

                  <p>Bedding Set</p>

                  <small>{selectedSize}</small>
                </div>

                <strong>{formatPrice(beddingTotal)}</strong>
              </div>

              {embroideryEnabled && (
                <div className="studio-order-product">
                  <div className="studio-mini-monogram">
                    {embroideryPreview}
                  </div>

                  <div>
                    <strong>Embroidery × {quantity * 2}</strong>

                    <p>{designs[selectedDesign].name}</p>

                    <small>{placements[placement]}</small>
                  </div>

                  <strong>{formatPrice(embroideryTotal)}</strong>
                </div>
              )}

              {/* QUANTITY */}

              <div className="studio-price-row">
                <span>Quantity</span>

                <div className="studio-quantity">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      setQuantity((previous) => Math.max(1, previous - 1))
                    }
                  >
                    <Minus size={16} />
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((previous) => previous + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* TOTAL */}

              <div className="studio-total">
                <span>Total</span>

                <strong>{formatPrice(totalPrice)}</strong>
              </div>

              {/* ADD TO CART */}

              <button
                type="button"
                className="studio-primary"
                onClick={() => {
                  try {
                    onAdd(order);
                    onClose();
                  } catch {
                    setError("Unable to add this design to your cart.");
                  }
                }}
              >
                Add to cart
              </button>

              <button
                type="button"
                className="studio-outline"
                onClick={saveDesign}
              >
                {saved ? "Design saved" : "Save design"}
              </button>
            </>
          )}

          {/* ERROR MESSAGE */}

          {error && (
            <p className="studio-error" role="alert">
              {error}
            </p>
          )}

          {/* BACK BUTTON */}

          {step > 0 && (
            <button type="button" className="studio-back" onClick={goBack}>
              <ArrowLeft size={16} />
              Back
            </button>
          )}

          {step > 0 && (
            <small className="studio-disclaimer">
              Illustrative preview. Your uploaded photo is not automatically
              retouched.
            </small>
          )}
        </div>
      </div>
    </dialog>
  );
}
