export const SITE_URL = "https://raihanfarma.vercel.app";

export const WHATSAPP_URL =
  "https://wa.me/6285247092025?text=Halo%20Raihan%20Farma%2C%20saya%20ingin%20menanyakan%20jadwal%20dan%20mendaftar%20konsultasi.";

/** Google Maps place id for Apotek Raihan Farma (Hikun, Tanjung). */
export const MAPS_PLACE_ID = "ChIJ9Uu5Gr6x-i0R92plhBgOq9E";

export const MAPS_URL =
  `https://www.google.com/maps/search/?api=1&query=APOTEK+RAIHAN+FARMA&query_place_id=${MAPS_PLACE_ID}`;

/** Opens Google Maps navigation to the pharmacy from the visitor's location. */
export const MAPS_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=APOTEK+RAIHAN+FARMA&destination_place_id=${MAPS_PLACE_ID}`;

/** Official “Share → Embed a map” iframe URL for Apotek Raihan Farma. */
export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.0267494874734!2d115.3892257!3d-2.143437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dfab1be1ab94bf5%3A0xd1ab0e1884656af7!2sAPOTEK%20RAIHAN%20FARMA!5e0!3m2!1sid!2sid!4v1726200000000!5m2!1sid!2sid";

export const PHONE_TEL = "tel:+6285247092025";
export const PHONE_DISPLAY = "0852-4709-2025";

export const BUSINESS = {
  name: "Apotek Raihan Farma",
  alternateName: "Raihan Farma",
  phone: "+6285247092025",
  address: {
    streetAddress: "Jl. Basuki Rahmat No.29 RT.03",
    locality: "Hikun",
    city: "Tanjung",
    region: "Kalimantan Selatan",
    postalCode: "71571",
    country: "ID"
  },
  coordinates: { latitude: -2.143437, longitude: 115.3892257 }
} as const;

export const DOCTOR_IMAGE = "/images/doctor.png";

export const LOGO_PATH = "/Logo.png";
export const LOGO_MARK_PATH = "/images/logo-mark.png";
export const LOGO_ALT = "Logo Raihan Farma — Apotek, Dokter Umum & Psikologi Tanjung Tabalong";
