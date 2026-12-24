import React, { useState, useEffect } from "react";
import {
  Navbar,
  Nav,
  NavDropdown,
  Container,
  Offcanvas,
} from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const PHONE = "+917414947373";

const EMAIL = "booking@yatrasetucabs.com";

const WHATSAPP_URL = `https://wa.me/917414947373?text=${encodeURIComponent(
  "Hello Yatra Setu Cabs Team,\n\nI am interested in booking a cab. Could you please share the available vehicles, seating capacity, rental pricing, and booking details?\n\nThank you!"
)}`;

const menuItems = [
  {
    title: "Home",
    path: "/",
    icon: "fa-house",
  },
  {
    title: "About Us",
    icon: "fa-circle-info",
    children: [
      {
        title: "About Us",
        path: "/about-us",
      },
      {
        title: "Terms & Conditions",
        path: "/term-condition",
      },
      {
        title: "Privacy Policy",
        path: "/privacy-policy",
      },
    ],
  },
  {
    title: "Services",
    path: "/services",
    icon: "fa-briefcase",
  },
  {
    title: "Our Fleet",
    path: "/our-fleet",
    icon: "fa-car-side",
  },
  {
    title: "Packages",
    path: "/packages",
    icon: "fa-suitcase-rolling",
  },
  {
    title: "Our Network",
    path: "/OurNetwork",
    icon: "fa-map-location-dot",
  },
 {
    title: " Airport Cabs ",
    icon: "fa-headset",
    children: [
      {
        title: "Mumbai Airport Cabs",
        path: "/pune-to-mumbai-airport-cab",
      },
      {
        title: "Navi Mumbai Airport Cab",
        path: "/pune-to-navi-mumbai-airport-cab",
      },
    ],
  },
  {
    title: "Gallery",
    path: "/gallery",
    icon: "fa-images",
  },
  {
    title: "Career",
    path: "/career",
    icon: "fa-users",
  },
  {
    title: "Contact Us",
    icon: "fa-headset",
    children: [
      {
        title: "Contact Us",
        path: "/contact-us",
      },
      {
        title: "Enquiry",
        path: "/enquiry",
      },
    ],
  },
];

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const location = useLocation();

  useEffect(() => {
    setIsNavOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 992px)");

    const handleResize = (event) => {
      if (event.matches) {
        setIsNavOpen(false);
        setActiveDropdown(null);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  const closeMenu = () => {
    setIsNavOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (title) => {
    setActiveDropdown((previous) =>
      previous === title ? null : title
    );
  };

  const isActive = (path) => {
    return (
      location.pathname.toLowerCase().replace(/\/+$/, "") ===
      path.toLowerCase().replace(/\/+$/, "")
    );
  };

  const isParentActive = (item) => {
    return item.children?.some((child) =>
      isActive(child.path)
    );
  };

  return (
    <header className="nt-header">

      {/* Desktop Header */}

      <div className="d-none d-lg-block">

        <div className="header-top bgg-darkk pt-md-2">
          <div className="container">
            <div className="row justify-content-center align-items-center">

              <div className="col-auto">

                <div className="header-top-contact">

                  <ul className="anchor d-md-flex align-items-center">

                    <li className="px-md-5 fw-bold">
                      <a
                        className="text-white"
                        href={`tel:${PHONE}`}
                      >
                        <i className="fas fa-phone-volume text-white"></i>
                        {" "}
                        +91 7414947373
                      </a>
                    </li>

                    <li className="px-md-5">
                      <a
                        className="text-white"
                        href={`mailto:${EMAIL}`}
                      >
                        <i className="far fa-envelope text-white"></i>
                        {" "}
                        <span className="text-white fw-bold">
                          {EMAIL}
                        </span>
                      </a>
                    </li>

                    <li className="d-flex gap-3 ysc-social-icons">
  <a
    href="https://www.instagram.com/yatrasetucab/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <i className="fab fa-instagram"></i>
  </a>

  <a
    href="https://www.facebook.com/profile.php?id=61597950872533"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <i className="fab fa-facebook-f"></i>
  </a>

  <a
    href="https://x.com/yatrasetucabs"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Twitter"
  >
    <i className="fab fa-twitter"></i>
  </a>

  <a
    href="https://in.pinterest.com/yatrasetucab/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Pinterest"
  >
    <i className="fab fa-pinterest-p"></i>
  </a>

  <a
    href="https://www.youtube.com/@Yatrasetucabs"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="YouTube"
  >
    <i className="fab fa-youtube"></i>
  </a>
</li>

                  </ul>

                </div>

              </div>

            </div>
          </div>
        </div>

        <div className="main-navigation">

          <Navbar expand="lg">

            <Container>

              <Link to="/" onClick={closeMenu}>
                <img
                  src="/images/logo.jpg"
                  className="logoo"
                  alt="Yatra Setu Cabs"
                />
              </Link>

              <Nav className="mx-auto">

                {menuItems.map((item, index) =>

                  item.children ? (

                    <NavDropdown
                      key={item.title}
                      title={item.title}
                      id={`nt-desktop-dropdown-${index}`}
                      className="fw-bold"
                      active={isParentActive(item)}
                    >

                      {item.children.map((child) => (

                        <NavDropdown.Item
                          key={child.path}
                          as={Link}
                          to={child.path}
                          active={isActive(child.path)}
                        >
                          {child.title}
                        </NavDropdown.Item>

                      ))}

                    </NavDropdown>

                  ) : (

                    <Nav.Link
                      key={item.path}
                      as={Link}
                      to={item.path}
                      active={isActive(item.path)}
                      className="fw-bold nav-item"
                    >
                      {item.title}
                    </Nav.Link>

                  )

                )}

              </Nav>

            </Container>

          </Navbar>

        </div>

      </div>

      {/* Mobile Header */}

      <div className="nt-mobile-header d-lg-none">

        <div className="nt-mobile-topbar">

          <a href={`tel:${PHONE}`}>
            <i className="fa-solid fa-phone-volume"></i>
            <span>+91 7414947373</span>
          </a>

          <span className="nt-mobile-top-divider"></span>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-whatsapp"></i>
            <span>WhatsApp</span>
          </a>

        </div>

        <div className="nt-mobile-main">

          <Link
            to="/"
            className="nt-mobile-logo"
            onClick={closeMenu}
          >
            <img
              src="/images/logo.jpg"
              alt="Yatra Setu Cabs"
            />
          </Link>

          <div className="nt-mobile-header-actions">

            <a
              href={`tel:${PHONE}`}
              className="nt-mobile-call-icon"
              aria-label="Call Yatra Setu Cabs"
            >
              <i className="fa-solid fa-phone-volume"></i>
            </a>

            <button
              type="button"
              className="nt-mobile-menu-toggle"
              onClick={() => setIsNavOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isNavOpen}
              aria-controls="nt-mobile-navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

          </div>

        </div>

        <div className="nt-header-color-strip">
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}

      <Offcanvas
        show={isNavOpen}
        onHide={closeMenu}
        placement="end"
        className="nt-mobile-drawer"
        id="nt-mobile-navigation"
        aria-labelledby="nt-mobile-drawer-title"
        backdrop={true}
        scroll={false}
      >

        <Offcanvas.Header className="nt-drawer-header">

          <Link
            to="/"
            className="nt-drawer-logo"
            onClick={closeMenu}
          >
            <img
              src="/images/logo.jpg"
              alt="Yatra Setu Cabs"
            />
          </Link>

          <button
            type="button"
            className="nt-drawer-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

        </Offcanvas.Header>

        <div className="nt-header-color-strip">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <Offcanvas.Body className="nt-drawer-body">

          <div className="nt-drawer-welcome">

            <span className="nt-drawer-welcome-subtitle">
              WELCOME TO Yatra Setu Cabs
            </span>

            <h3 id="nt-mobile-drawer-title">
              Your Journey Starts Here
            </h3>

            <p>
              Local • Outstation • Airport • Pan India
            </p>

            <i
              className="fa-solid fa-route nt-drawer-bg-icon"
              aria-hidden="true"
            ></i>

          </div>

          <div className="nt-drawer-menu-label">
            <span>EXPLORE OUR WEBSITE</span>
            <span></span>
          </div>

          <nav
            className="nt-drawer-navigation"
            aria-label="Mobile navigation"
          >

            {menuItems.map((item, index) => {

              const hasChildren = Boolean(item.children);

              const active = hasChildren
                ? isParentActive(item)
                : isActive(item.path);

              const expanded =
                activeDropdown === item.title;

              return (

                <div
                  key={item.title}
                  className={`nt-drawer-menu-item nt-menu-theme-${
                    (index % 3) + 1
                  }`}
                >

                  {hasChildren ? (

                    <button
                      type="button"
                      className={`nt-drawer-menu-link ${
                        active ? "nt-menu-active" : ""
                      } ${expanded ? "nt-menu-expanded" : ""}`}
                      onClick={() =>
                        toggleDropdown(item.title)
                      }
                      aria-expanded={expanded}
                      aria-controls={`nt-submenu-${index}`}
                    >

                      <span className="nt-drawer-menu-icon">
                        <i
                          className={`fa-solid ${item.icon}`}
                        ></i>
                      </span>

                      <span className="nt-drawer-menu-title">
                        {item.title}
                      </span>

                      <i className="fa-solid fa-chevron-down nt-drawer-arrow"></i>

                    </button>

                  ) : (

                    <Link
                      to={item.path}
                      onClick={closeMenu}
                      className={`nt-drawer-menu-link ${
                        active ? "nt-menu-active" : ""
                      }`}
                      aria-current={
                        active ? "page" : undefined
                      }
                    >

                      <span className="nt-drawer-menu-icon">
                        <i
                          className={`fa-solid ${item.icon}`}
                        ></i>
                      </span>

                      <span className="nt-drawer-menu-title">
                        {item.title}
                      </span>

                      <i className="fa-solid fa-chevron-right nt-drawer-arrow"></i>

                    </Link>

                  )}

                  {hasChildren && (

                    <div
                      id={`nt-submenu-${index}`}
                      className={`nt-drawer-submenu ${
                        expanded ? "nt-submenu-open" : ""
                      }`}
                      hidden={!expanded}
                    >

                      {item.children.map((child) => (

                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={closeMenu}
                          className={`nt-drawer-submenu-link ${
                            isActive(child.path)
                              ? "nt-submenu-active"
                              : ""
                          }`}
                          aria-current={
                            isActive(child.path)
                              ? "page"
                              : undefined
                          }
                        >

                          <span className="nt-submenu-dot"></span>

                          <span>{child.title}</span>

                          <i className="fa-solid fa-arrow-right-long"></i>

                        </Link>

                      ))}

                    </div>

                  )}

                </div>

              );

            })}

          </nav>

          {/* Popular Routes */}

          <div className="nt-drawer-popular-routes">

            <h4>
              <i className="fa-solid fa-map-location-dot"></i>
              Popular Travel Routes
            </h4>

            <Link
              to="/pune-to-goa-cab"
              onClick={closeMenu}
            >
              <span>Pune to Goa Cab</span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </Link>

            <Link
              to="/goa-to-pune-cabs"
              onClick={closeMenu}
            >
              <span>Goa to Pune Cabs</span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </Link>

            <Link
              to="/pune-to-konkan-cab-service"
              onClick={closeMenu}
            >
              <span>Pune to Konkan Cab</span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </Link>

          </div>

          {/* Contact Details */}

          <div className="nt-drawer-contact">

            <h4>Connect With Yatra Setu Cabs</h4>

            <a href={`tel:${PHONE}`}>

              <span className="nt-drawer-contact-icon">
                <i className="fa-solid fa-phone-volume"></i>
              </span>

              <div>
                <small>Cab Booking & Enquiry</small>
                <strong>+91 7414947373</strong>
              </div>

            </a>

            <a href={`mailto:${EMAIL}`}>

              <span className="nt-drawer-contact-icon">
                <i className="fa-solid fa-envelope"></i>
              </span>

              <div>
                <small>Email Us</small>
                <strong>{EMAIL}</strong>
              </div>

            </a>

          </div>

        </Offcanvas.Body>

        {/* Fixed Drawer Bottom Buttons */}

        <div className="nt-drawer-footer">

          <a
            href={`tel:${PHONE}`}
            className="nt-drawer-call-btn"
          >
            <i className="fa-solid fa-phone-volume"></i>
            Call Now
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nt-drawer-whatsapp-btn"
          >
            <i className="fa-brands fa-whatsapp"></i>
            WhatsApp
          </a>

        </div>

      </Offcanvas>

    </header>
  );
};

export default Header;