import { Icon } from "@/components/ui/icon";
import {
  BUSINESS,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL
} from "@/lib/constants";

export function HomeLocation() {
  return (
    <section id="kontak" className="hp-section">
      <div className="container">
        <div className="hp-heading">
          <h2>Lokasi dan kontak</h2>
        </div>
        <div className="hp-location">
          <div className="hp-map">
            <iframe
              src={MAPS_EMBED_URL}
              title="Lokasi Apotek Raihan Farma di Google Maps"
              width={600}
              height={450}
              referrerPolicy="no-referrer-when-downgrade"
              loading="lazy"
              allowFullScreen
            />
          </div>
          <div className="hp-contact">
            <address>
              <strong>{BUSINESS.name}</strong>
              {BUSINESS.address.streetAddress}
              <br />
              {BUSINESS.address.locality}, Kecamatan {BUSINESS.address.city}
              <br />
              Kabupaten Tabalong, {BUSINESS.address.region} {BUSINESS.address.postalCode}
            </address>
            <p>
              Telepon / WhatsApp
              <br />
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </p>
            <div className="hp-actions">
              <a
                className="button primary small"
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Petunjuk arah <Icon name="arrow" />
              </a>
              <a className="button secondary small" href={WHATSAPP_URL}>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
