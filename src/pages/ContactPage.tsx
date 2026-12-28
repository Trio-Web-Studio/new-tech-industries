import React from 'react';
import type { NavSection } from '../components/Header';
import { PagePager } from '../components/PagePager';

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/NwWSP47zkkixRwfE7';
const WHATSAPP_PREFILL = encodeURIComponent(
  'Hello New Tech Industries, I visited your website and would like to enquire about your products and manufacturing capabilities.'
);

const WhatsAppIcon: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.21-4.97-4.4-.14-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.65-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
  </svg>
);

const GoogleMapsIcon: React.FC = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84.95 1.54 2.2 2.86 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.54 2.21-2.86 3.16-4.4C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7z"
      fill="#EA4335"
    />
    <path
      d="M12 2C9.5 2 7.3 3.31 6.06 5.29L12 10.25V2z"
      fill="#B31412"
    />
    <path
      d="M6.06 5.29A6.96 6.96 0 0 0 5 9c0 1.74.5 3.37 1.41 4.84l5.59-3.59-5.94-4.96z"
      fill="#4285F4"
    />
    <path
      d="M6.41 13.84c.95 1.54 2.2 2.86 3.16 4.4l2.43-1.74v-6.25l-5.59 3.59z"
      fill="#FBBC04"
    />
    <path
      d="M12 16.5l-2.43 1.74c.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.54 2.21-2.86 3.16-4.4L12 10.25v6.25z"
      fill="#34A853"
    />
    <circle cx="12" cy="9" r="2.75" fill="#FFFFFF" />
  </svg>
);

interface ContactPageProps {
  onNavigate: (section: NavSection) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <article className="corp-page" aria-label="Contact New Tech Industries">
      <div className="corp-container">
        <header className="corp-page-header">
          <span className="corp-eyebrow">CONTACT</span>
          <h1 className="corp-title">
            <span className="corp-title-white">CONNECT WITH</span>{' '}
            <span className="corp-title-orange">NEW TECH INDUSTRIES.</span>
          </h1>
          <p className="corp-lead">
            Reach our engineering and management team in Maraimalai Nagar, Tamil Nadu for
            precision machining inquiries and manufacturing partnerships.
          </p>
        </header>

        <section className="corp-grid-2 contact-columns" aria-label="Contact details and locations">
          <div className="corp-block contact-col">
            <h2 className="corp-block-title">GET IN TOUCH</h2>

            <div className="contact-partner-card">
              <span className="contact-label">GENERAL INQUIRIES</span>
              <a className="contact-link" href="mailto:info@newtechmmnagar.com">
                info@newtechmmnagar.com
              </a>
              <span className="contact-label contact-gstin-label">GSTIN</span>
              <span className="contact-value">33AAFFN3148K1Z9</span>
            </div>

            <div className="contact-partner-card">
              <span className="contact-partner-name">J. BALACHANDAR</span>
              <span className="contact-label">MANAGING PARTNER</span>
              <a className="contact-link" href="tel:+919840725270">
                9840725270
              </a>
              <a className="contact-sublink" href="mailto:balanewtech@yahoo.co.in">
                balanewtech@yahoo.co.in
              </a>
              <a
                className="whatsapp-btn"
                href={`https://wa.me/919840725270?text=${WHATSAPP_PREFILL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>

            <div className="contact-partner-card">
              <span className="contact-partner-name">D. JAYAKRISHNAN</span>
              <span className="contact-label">MANAGING PARTNER</span>
              <a className="contact-link" href="tel:+919884714277">
                9884714277
              </a>
              <a className="contact-sublink" href="mailto:jknewtech@gmail.com">
                jknewtech@gmail.com
              </a>
              <a
                className="whatsapp-btn"
                href={`https://wa.me/919884714277?text=${WHATSAPP_PREFILL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>
          </div>

          <div className="corp-block contact-col">
            <h2 className="corp-block-title">MANUFACTURING LOCATIONS</h2>

            <div className="contact-location-box">
              <span className="contact-label">PRIMARY FACILITY PIN</span>
              <p className="contact-location-note">
                Open the verified Google Maps pin for New Tech Industries in Maraimalai Nagar.
              </p>
              <a
                className="view-location-btn"
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GoogleMapsIcon />
                <span>VIEW ON GOOGLE MAPS</span>
                <svg
                  className="view-location-arrow"
                  width="15"
                  height="15"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10L10 4M10 4H5M10 4V9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            <div className="contact-partner-card">
              <span className="contact-label">UNIT I — OFFICE &amp; WORKS</span>
              <p className="contact-address">
                Survey No. 157/3, Gudalur Village, Maraimalai Nagar,
                <br />
                Chengalpattu District – 603204, Tamil Nadu, India.
              </p>
              <span className="contact-label contact-gstin-label">UNIT II — WORKS</span>
              <p className="contact-address">
                Survey No. 157/9, Gudalur Village, Maraimalai Nagar,
                <br />
                Chengalpattu District – 603204, Tamil Nadu, India.
              </p>
            </div>

            <div className="contact-partner-card">
              <span className="contact-label">FABRICATION UNIT</span>
              <p className="contact-address">
                No. 199, SIDCO Women&apos;s Estate,
                <br />
                Kattur, Thirumullaivoyal,
                <br />
                Chennai – 600062, Tamil Nadu, India.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-closing-brand" aria-label="Brand statement">
          <div className="contact-closing-wordmark">
            <span className="corp-title-white">NEW TECH</span>{' '}
            <span className="corp-title-orange">INDUSTRIES</span>
          </div>
          <p className="contact-closing-tagline">PRECISION. PERFORMANCE. ENGINEERING.</p>
        </section>
      </div>

      <PagePager
        prev={{ section: 'QUALITY', label: 'QUALITY' }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
