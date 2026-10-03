import { Icon } from "@/components/ui/icon";
import { BUSINESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, WHATSAPP_URL } from "@/lib/constants";

type LocationProps = {
  showHeading?: boolean;
};

export function Location({ showHeading = true }: LocationProps) {
  return (
    <section id="kontak" className="location-section">
      <div className="container location-panel">
        <div className="map-embed">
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
        <div className="location-copy">
          {showHeading ? (
            <>
              <p className="eyebrow">TEMUKAN RAIHAN FARMA</p>
              <h2>
                Kami ada
                <br />
                <em>di dekat Anda.</em>
              </h2>
            </>
          ) : null}
          <p className="address">
            {BUSINESS.name}
            <br />
            {BUSINESS.address.streetAddress}
            <br />
            {BUSINESS.address.locality}, Kecamatan {BUSINESS.address.city}
            <br />
            Kabupaten Tabalong, {BUSINESS.address.region} {BUSINESS.address.postalCode}
          </p>
          <div className="location-actions">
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
    </section>
  );
}
