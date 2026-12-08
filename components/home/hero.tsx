import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { DOCTOR_IMAGE, MAPS_DIRECTIONS_URL, WHATSAPP_URL } from "@/lib/constants";
import { DOCTOR } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="beranda" className="hero editorial-hero">
      <div className="container editorial-hero-grid">
        <div className="editorial-hero-copy">
          <p className="editorial-kicker">
            <span className="editorial-kicker-mark" /> KESEHATAN KELUARGA · HIKUN
          </p>
          <h1 className="editorial-hero-title">
            Kesehatan keluarga,
            <br />
            <em>dekat dari rumah.</em>
          </h1>
          <p className="editorial-hero-lead">
            Apotek, praktik dokter umum, dan layanan psikologi untuk warga
            Tanjung — hadir di satu tempat di Hikun.
          </p>
          <div className="editorial-hero-actions">
            <a className="button primary" href={WHATSAPP_URL}>
              Hubungi via WhatsApp <Icon name="arrow" />
            </a>
            <a className="button secondary" href="/jadwal">
              Lihat jadwal praktik
            </a>
          </div>
          <a
            className="editorial-address"
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="editorial-address-icon">
              <Icon name="pin" />
            </span>
            <span>
              Jl. Basuki Rahmat No.29, Hikun
              <small>Petunjuk arah ke Raihan Farma</small>
            </span>
            <Icon name="arrow" />
          </a>
        </div>

        <div className="editorial-hero-visual">
          <div className="editorial-photo-frame">
            <Image
              className="editorial-doctor-photo"
              src={DOCTOR_IMAGE}
              fill
              priority
              sizes="(max-width: 760px) 90vw, 47vw"
              alt={`${DOCTOR.name}, dokter umum di Raihan Farma`}
            />
            <div className="editorial-photo-wash" />
            <div className="editorial-photo-topline">
              <span>RAIHAN FARMA</span>
              <span>HIKUN · TANJUNG</span>
            </div>
            <div className="editorial-doctor-caption">
              <div>
                <span>LAYANAN DOKTER UMUM</span>
                <strong>{DOCTOR.name}</strong>
              </div>
              <a href="/tim" aria-label="Kenali tim Raihan Farma">
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="editorial-photo-index" aria-hidden="true">
            <span>01</span>
            <span>DEKAT · HANGAT · TERARAH</span>
          </div>
        </div>
      </div>
    </section>
  );
}
