import { Icon } from "@/components/ui/icon";

const serviceLinks = [
  ["01", "Apotek", "#layanan-apotek"],
  ["02", "Dokter umum", "#layanan-dokter"],
  ["03", "Psikologi", "#layanan-psikologi"]
] as const;

export function IntroStrip() {
  return (
    <section className="intro-strip editorial-route" aria-label="Layanan Raihan Farma">
      <div className="container editorial-route-inner">
        <p className="editorial-route-title">
          Tiga layanan.
          <strong>Satu alamat.</strong>
        </p>
        <nav className="editorial-route-links" aria-label="Pilih layanan">
          {serviceLinks.map(([number, label, href]) => (
            <a href={href} key={number}>
              <span>{number}</span>
              <strong>{label}</strong>
              <Icon name="arrow" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
