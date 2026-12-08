import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { DOCTOR_IMAGE, WHATSAPP_URL } from "@/lib/constants";
import { DOCTOR, PRACTICE_SCHEDULE, PSYCHOLOGIST } from "@/lib/site-data";

export function TeamSchedule() {
  return (
    <section id="tim" className="hp-section hp-section-tint">
      <div className="container">
        <div className="hp-heading">
          <h2>Dokter, psikolog, dan jadwal praktik</h2>
          <p>Jadwal adalah panduan awal. Konfirmasi lewat WhatsApp sebelum berkunjung.</p>
        </div>

        <div className="hp-team">
          <article className="hp-person">
            <div className="hp-person-photo hp-person-crop">
              <Image
                src={DOCTOR_IMAGE}
                width={480}
                height={480}
                sizes="120px"
                alt={`${DOCTOR.name}, dokter umum Raihan Farma`}
              />
            </div>
            <div className="hp-person-body">
              <p className="hp-role">{DOCTOR.role}</p>
              <h3>{DOCTOR.name}</h3>
              <p>{DOCTOR.blurb}</p>
              <dl className="hp-hours">
                <div>
                  <dt>{PRACTICE_SCHEDULE.doctorWeekdays}</dt>
                  <dd>{PRACTICE_SCHEDULE.doctorWeekdayHours}</dd>
                </div>
                <div>
                  <dt>{PRACTICE_SCHEDULE.doctorSunday}</dt>
                  <dd>{PRACTICE_SCHEDULE.doctorSundayHours}</dd>
                </div>
              </dl>
              <a className="button primary small" href={WHATSAPP_URL}>
                Konfirmasi jadwal dokter <Icon name="arrow" />
              </a>
            </div>
          </article>

          <article className="hp-person">
            <div className="hp-person-photo hp-person-mono" aria-hidden="true">
              S
            </div>
            <div className="hp-person-body">
              <p className="hp-role">{PSYCHOLOGIST.role}</p>
              <h3>{PSYCHOLOGIST.name}</h3>
              <p>{PSYCHOLOGIST.blurb}</p>
              <dl className="hp-hours">
                <div>
                  <dt>Hari praktik</dt>
                  <dd>{PSYCHOLOGIST.hoursNote}</dd>
                </div>
              </dl>
              <a className="button primary small" href={WHATSAPP_URL}>
                Atur janji psikologi <Icon name="arrow" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
