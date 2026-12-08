import { Icon, type IconName } from "@/components/ui/icon";
import { WHATSAPP_URL } from "@/lib/constants";

const SERVICES: {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  href: string;
  cta: string;
}[] = [
  {
    id: "layanan-dokter",
    icon: "doctor",
    title: "Praktik dokter umum",
    text: "Konsultasi dan pemeriksaan berbagai keluhan kesehatan umum untuk anak, dewasa, dan keluarga.",
    href: "/jadwal",
    cta: "Lihat jadwal"
  },
  {
    id: "layanan-psikologi",
    icon: "heart",
    title: "Praktik psikologi",
    text: "Konsultasi psikologi untuk individu dan keluarga bersama Saudah, S. Psi Psikolog. Dengan janji.",
    href: "/tim",
    cta: "Kenali psikolog"
  },
  {
    id: "layanan-apotek",
    icon: "pill",
    title: "Apotek",
    text: "Kebutuhan obat dan penebusan resep dengan pendampingan tenaga kefarmasian.",
    href: WHATSAPP_URL,
    cta: "Tanya ketersediaan obat"
  }
];

export function HomeServices() {
  return (
    <section id="layanan" className="hp-section">
      <div className="container">
        <div className="hp-heading">
          <h2>Layanan</h2>
          <p>Tiga layanan di satu alamat, Jl. Basuki Rahmat No.29, Hikun.</p>
        </div>
        <ul className="hp-services">
          {SERVICES.map((service) => (
            <li id={service.id} key={service.id}>
              <span className="hp-service-icon">
                <Icon name={service.icon} />
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <a href={service.href} className="hp-link">
                {service.cta} <Icon name="arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
