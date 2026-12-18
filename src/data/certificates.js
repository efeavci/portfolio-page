import efzImage from "../../assets/images/certificates/informatiker-efz.webp";
import bmImage from "../../assets/images/certificates/berufsmaturitaet.webp";
import cpreImage from "../../assets/images/certificates/ireb-cpre-foundation-level.webp";

// Geschwärzte, öffentliche Kopien der Nachweise
export const certificates = {
  efz: {
    title: "Informatiker EFZ",
    label: "EIDG. FÄHIGKEITSZEUGNIS",
    meta: "Technische Fachschule Bern · Kanton Bern · 01.07.2024",
    image: efzImage,
    alt: "Fähigkeitszeugnis Informatiker EFZ, personenbezogene Angaben geschwärzt",
    pdf: "informatiker-efz.pdf",
  },
  bm: {
    title: "Technische Berufsmaturität",
    label: "BERUFSMATURITÄTSZEUGNIS",
    meta: "GIBB Bern · Kanton Bern · 05.07.2024",
    image: bmImage,
    alt: "Berufsmaturitätszeugnis, personenbezogene Angaben geschwärzt",
    pdf: "berufsmaturitaet.pdf",
  },
  cpre: {
    title: "IREB CPRE Foundation Level",
    label: "ZERTIFIKAT",
    meta: "IREB · SAQ Swiss Association for Quality · 29.01.2026",
    image: cpreImage,
    alt: "Zertifikat IREB CPRE Foundation Level, personenbezogene Angaben geschwärzt",
    pdf: "ireb-cpre-foundation-level.pdf",
    extraNote: "Digitale Originalsignatur und Verifikationscode sind nicht Bestandteil dieser Kopie.",
  },
};
