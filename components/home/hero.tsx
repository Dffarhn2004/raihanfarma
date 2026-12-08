import { Icon } from "@/components/ui/icon";
import {
  BUSINESS,
  MAPS_DIRECTIONS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL
} from "@/lib/constants";
import { DOCTOR, PRACTICE_SCHEDULE, PSYCHOLOGIST } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="beranda" className="hp-hero">
      <div className="container hp-hero-grid">
        <div className="hp-hero-copy">
          <h1>Apotek dan praktik dokter umum di Tanjung, Tabalong</h1>
          <p className="hp-lead">
            Konsultasi dokter umum, praktik psikologi, dan layanan obat serta resep
            di Hikun. Kami melayani rawat jalan dan tidak menyediakan rawat inap.
          </p>
          <div className="hp-actions">
            <a className="button primary" href={WHATSAPP_URL}>
              Daftar lewat WhatsApp <Icon name="arrow" />
            </a>
            <a
              className="button secondary"
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Petunjuk arah
            </a>
          </div>
        </div>

        <aside className="hp-visit" aria-label="Informasi kunjungan">
          <h2>Info kunjungan</h2>
          <dl>
            <div>
              <dt>Dokter umum</dt>
              <dd>
                {PRACTICE_SCHEDULE.doctorWeekdays}, {PRACTICE_SCHEDULE.doctorWeekdayHours}
                <br />
                {PRACTICE_SCHEDULE.doctorSunday}, {PRACTICE_SCHEDULE.doctorSundayHours}
                <small>{DOCTOR.name}</small>
              </dd>
            </div>
            <div>
              <dt>Psikologi</dt>
              <dd>
                {PSYCHOLOGIST.hoursNote}
                <small>{PSYCHOLOGIST.name}</small>
              </dd>
            </div>
            <div>
              <dt>Alamat</dt>
              <dd>
                {BUSINESS.address.streetAddress}, {BUSINESS.address.locality},
                Kec. {BUSINESS.address.city}, Kab. Tabalong
              </dd>
            </div>
            <div>
              <dt>Telepon</dt>
              <dd>
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              </dd>
            </div>
          </dl>
          <p className="hp-visit-note">
            Jam praktik bisa berubah. Konfirmasi lewat WhatsApp sebelum datang.
          </p>
        </aside>
      </div>
    </section>
  );
}
