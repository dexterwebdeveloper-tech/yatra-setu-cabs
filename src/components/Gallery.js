import React, {
  useState,
  useEffect,
  useRef,
  useCallback
} from "react";
import { createPortal } from "react-dom";
import "./Gallery.css";

const galleryData = [
  {
    id: 1,
    title: "Swift Dzire",
    category: "Sedan",
    image: "/images/fleet/Swift-Dzire.jpg",
    description: "Comfortable sedan for everyday journeys."
  },
  {
    id: 2,
    title: "Maruti Ertiga",
    category: "SUV & MPV",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    description: "Spacious travel for families and small groups."
  },
  {
    id: 3,
    title: "Toyota Rumion",
    category: "SUV & MPV",
    image: "/images/fleet/Toyota-Rumion.jpg",
    description: "Convenient and comfortable outstation travel."
  },
  {
    id: 4,
    title: "Kia Carens",
    category: "SUV & MPV",
    image: "/images/fleet/kia.jpg",
    description: "Modern comfort for memorable road trips."
  },
  {
    id: 5,
    title: "Toyota Innova",
    category: "SUV & MPV",
    image: "/images/fleet/innova.jpg",
    description: "Relaxed journeys for families and groups."
  },
  {
    id: 6,
    title: "Innova Crysta",
    category: "Premium",
    image: "/images/fleet/Innova-Crysta.jpg",
    description: "Premium comfort for long-distance journeys."
  },
  {
    id: 7,
    title: "Innova Hycross",
    category: "Premium",
    image: "/images/fleet/Innova-Hycross.jpg",
    description: "Modern luxury for business and leisure travel."
  },
  {
    id: 8,
    title: "Tempo Traveller",
    category: "Group Travel",
    image: "/images/fleet/Tempo-Traveller.jpg",
    description: "Spacious transportation for group tours."
  },
  {
    id: 9,
    title: "Mini Bus",
    category: "Group Travel",
    image: "/images/fleet/Mini-Bus.jpg",
    description: "Convenient travel for larger groups."
  }
];

const categories = [
  "All Vehicles",
  "Sedan",
  "SUV & MPV",
  "Premium",
  "Group Travel"
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] =
    useState("All Vehicles");

  const [activeIndex, setActiveIndex] = useState(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const touchStart = useRef(null);
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);
  const previousFocus = useRef(null);

  const filteredImages =
    activeCategory === "All Vehicles"
      ? galleryData
      : galleryData.filter(
          (item) => item.category === activeCategory
        );

  const totalImages = filteredImages.length;
  const isOpen = activeIndex !== null;

  const currentImage = isOpen
    ? filteredImages[activeIndex]
    : null;

  const openGallery = (index) => {
    previousFocus.current = document.activeElement;
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const closeGallery = useCallback(() => {
    setActiveIndex(null);
    setIsPlaying(false);
  }, []);

  const nextImage = useCallback(() => {
    setActiveIndex((previous) =>
      previous === null || totalImages === 0
        ? previous
        : (previous + 1) % totalImages
    );
  }, [totalImages]);

  const previousImage = useCallback(() => {
    setActiveIndex((previous) =>
      previous === null || totalImages === 0
        ? previous
        : (previous - 1 + totalImages) % totalImages
    );
  }, [totalImages]);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setActiveIndex(null);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const oldOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousImage();
      }

      if (event.key === "Tab") {
        const focusableElements =
          modalRef.current?.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex="0"]'
          );

        if (!focusableElements?.length) return;

        const first = focusableElements[0];

        const last =
          focusableElements[focusableElements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus.current?.focus();
    };
  }, [
    isOpen,
    closeGallery,
    nextImage,
    previousImage
  ]);

  useEffect(() => {
    if (!isOpen || !isPlaying || totalImages < 2) {
      return;
    }

    const interval = setInterval(nextImage, 3500);

    return () => clearInterval(interval);
  }, [
    isOpen,
    isPlaying,
    nextImage,
    totalImages
  ]);

  const handleTouchStart = (event) => {
    touchStart.current =
      event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;

    const touchEnd =
      event.changedTouches[0].clientX;

    const distance =
      touchStart.current - touchEnd;

    if (distance > 50) {
      nextImage();
    }

    if (distance < -50) {
      previousImage();
    }

    touchStart.current = null;
  };

  return (
    <>
     <div className="breadcrumb-bar">
      <div className="container">
        <div className="row align-items-center text-center">
          <div className="col-md-12 col-12">
            <h2 className="breadcrumb-title">Gallery</h2>
          </div>
        </div>
      </div>
    </div>

    
    
    <section className="ysc-gallery-section">

      <div className="container">

        <div className="ysc-gallery-heading">

          <span className="ysc-gallery-eyebrow">
            <i className="fa-solid fa-camera-retro"></i>
            EXPLORE OUR TRAVEL GALLERY
          </span>

          <h2>
            Every Journey, <em>A Beautiful Memory</em>
          </h2>

          <div className="ysc-gallery-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Explore the Yatra Setu Cabs vehicle gallery,
            featuring comfortable sedans, spacious SUVs,
            premium cars and group travel vehicles for
            local rides, airport transfers, family tours,
            corporate travel and outstation journeys.
          </p>

        </div>

        <div className="ysc-gallery-filter">

          {categories.map((category) => (

            <button
              type="button"
              key={category}
              aria-pressed={
                activeCategory === category
              }
              className={`ysc-gallery-filter-btn ${
                activeCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleCategory(category)
              }
            >
              <i
                className={`fa-solid ${
                  category === "All Vehicles"
                    ? "fa-grip"
                    : category === "Group Travel"
                    ? "fa-bus"
                    : category === "Premium"
                    ? "fa-crown"
                    : "fa-car-side"
                }`}
                aria-hidden="true"
              ></i>

              {category}

            </button>

          ))}

        </div>

        <div className="ysc-gallery-result">

          <span>
            <i className="fa-solid fa-images"></i>
            Showing {totalImages} Vehicles
          </span>

          <span>
            <i className="fa-solid fa-expand"></i>
            Click any image to explore
          </span>

        </div>

        <div className="row g-4">

          {filteredImages.map((item, index) => (

            <div
              className="col-12 col-sm-6 col-md-4"
              key={item.id}
            >

              <article
                className={`ysc-gallery-card ysc-gallery-theme-${
                  (index % 3) + 1
                }`}
              >

                <button
                  type="button"
                  className="ysc-gallery-image"
                  onClick={() => openGallery(index)}
                  aria-label={`View ${item.title} image`}
                >

                  <img
                    src={item.image}
                    alt={`${item.title} - Yatra Setu Cabs`}
                    loading="lazy"
                  />

                  <span className="ysc-gallery-category">
                    {item.category}
                  </span>

                  <span className="ysc-gallery-image-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="ysc-gallery-overlay">

                    <span className="ysc-gallery-zoom">
                      <i className="fa-solid fa-magnifying-glass-plus"></i>
                    </span>

                    <span>View Full Image</span>

                  </span>

                </button>

                <div className="ysc-gallery-card-content">

                  <div className="ysc-gallery-card-icon">
                    <i
                      className={`fa-solid ${
                        item.category === "Group Travel"
                          ? "fa-bus"
                          : "fa-car-side"
                      }`}
                    ></i>
                  </div>

                  <div className="ysc-gallery-card-text">

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                  <button
                    type="button"
                    className="ysc-gallery-open-btn"
                    onClick={() => openGallery(index)}
                    aria-label={`Expand ${item.title}`}
                  >
                    <i className="fa-solid fa-expand"></i>
                  </button>

                </div>

              </article>

            </div>

          ))}

        </div>

        <div className="ysc-gallery-bottom">

          <div className="ysc-gallery-bottom-icon">
            <i className="fa-solid fa-route"></i>
          </div>

          <div className="ysc-gallery-bottom-text">

            <h3>
              Choose Your Ride. Explore Your Destination.
            </h3>

            <p>
              Discover comfortable travel solutions
              with Yatra Setu Cabs.
            </p>

          </div>

          <a
            href="tel:+917414947373"
            className="ysc-gallery-call"
          >
            <i className="fa-solid fa-phone-volume"></i>
            +91 7414947373
          </a>

        </div>

      </div>

      {isOpen &&
        currentImage &&
        createPortal(

          <div
            className="ysc-lightbox"
            onClick={closeGallery}
          >

            <div
              className="ysc-lightbox-container"
              role="dialog"
              aria-modal="true"
              aria-label="Yatra Setu Cabs Image Gallery"
              ref={modalRef}
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <div className="ysc-lightbox-header">

                <div className="ysc-lightbox-heading">

                  <span>YATRA SETU CABS GALLERY</span>

                  <h3>{currentImage.title}</h3>

                </div>

                <div className="ysc-lightbox-actions">

                  <span
                    className="ysc-lightbox-counter"
                    aria-live="polite"
                  >
                    {activeIndex + 1} / {totalImages}
                  </span>

                  <button
                    type="button"
                    className="ysc-lightbox-play"
                    disabled={totalImages < 2}
                    onClick={() =>
                      setIsPlaying((previous) => !previous)
                    }
                    aria-label={
                      isPlaying
                        ? "Pause slideshow"
                        : "Play slideshow"
                    }
                  >
                    <i
                      className={`fa-solid ${
                        isPlaying
                          ? "fa-pause"
                          : "fa-play"
                      }`}
                    ></i>
                  </button>

                  <button
                    type="button"
                    ref={closeButtonRef}
                    className="ysc-lightbox-close"
                    onClick={closeGallery}
                    aria-label="Close gallery"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>

                </div>

              </div>

              <div
                className="ysc-lightbox-stage"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >

                <button
                  type="button"
                  className="ysc-lightbox-arrow ysc-lightbox-prev"
                  onClick={previousImage}
                  disabled={totalImages < 2}
                  aria-label="Previous image"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>

                <img
                  key={currentImage.id}
                  className="ysc-lightbox-main-image"
                  src={currentImage.image}
                  alt={`${currentImage.title} - Yatra Setu Cabs`}
                  draggable="false"
                />

                <button
                  type="button"
                  className="ysc-lightbox-arrow ysc-lightbox-next"
                  onClick={nextImage}
                  disabled={totalImages < 2}
                  aria-label="Next image"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>

              </div>

              <div className="ysc-lightbox-caption">

                <h4>{currentImage.title}</h4>

                <p>{currentImage.description}</p>

              </div>

              <div className="ysc-lightbox-thumbnails">

                {filteredImages.map((item, index) => (

                  <button
                    type="button"
                    key={item.id}
                    className={`ysc-lightbox-thumbnail ${
                      activeIndex === index
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    aria-label={`View ${item.title}`}
                    aria-current={
                      activeIndex === index
                        ? "true"
                        : undefined
                    }
                  >

                    <img
                      src={item.image}
                      alt={item.title}
                    />

                  </button>

                ))}

              </div>

              <div className="ysc-lightbox-help">

                <i className="fa-solid fa-hand-pointer"></i>

                Swipe or use arrow keys to explore

              </div>

            </div>

          </div>,

          document.body
        )}

    </section>
    </>
  );
}