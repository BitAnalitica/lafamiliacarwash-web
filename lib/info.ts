export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lafamiliacarwash-web.vercel.app").replace(/\/$/, "");

export const BIZ = {
  name: "Carwash/Detailing La Familia",
  short: "Detailing La Familia",
  street: "Av. Metropolitana 809",
  locality: "Comas",
  postalCode: "15314",
  city: "Lima",
  country: "PE",
  phoneDisplay: "+51 944 558 129",
  phoneTel: "+51944558129",
  lat: -11.9612414,
  lng: -77.0633154,
  maps:
    "https://www.google.com/maps/place/Carwash%2FDetailing+La+Familia/@-11.9612414,-77.0633154,17z/data=!3m1!4b1!4m6!3m5!1s0x9105cfd90cb401f1:0x257b4dc0188a125e!8m2!3d-11.9612414!4d-77.0633154!16s%2Fg%2F11mvrqlrqk",
  mapsEmbed: "https://maps.google.com/maps?q=-11.9612414,-77.0633154&z=16&hl=es&output=embed",
  instagram: "https://www.instagram.com/carwashlafamilia",
  tiktok: "https://www.tiktok.com/@autolavado_la_familia",
  linktree: "https://linktr.ee/Detailing_lafamilia",
};

export const WA_NUMBER = "51944558129";
export const WA_MESSAGE = "Hola, quiero consultar por los servicios de Detailing La Familia.";

export function waLink(message: string = WA_MESSAGE) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_URL = waLink();

export type IconName = "detail" | "seat" | "shield" | "polish" | "headlight" | "film" | "drop";

export type Service = {
  slug: string;
  title: string;
  text: string;
  points?: string[];
  icon: IconName;
  message: string;
};

export const SERVICES: Service[] = [
  {
    slug: "detallado-automotriz",
    title: "Detallado automotriz",
    text: "Un cuidado minucioso de tu auto, por dentro y por fuera, pensado para devolverle su mejor aspecto.",
    icon: "detail",
    message: "Hola, quiero consultar por el servicio de detallado automotriz.",
  },
  {
    slug: "lavado-de-salon",
    title: "Lavado de salón",
    text: "Limpieza profunda del interior de tu auto. Incluye el lavado de salón extremo.",
    points: ["Desmontaje de asientos", "Retiro de alfombra"],
    icon: "seat",
    message: "Hola, quiero consultar por el lavado de salón (incluido el lavado de salón extremo).",
  },
  {
    slug: "tratamiento-ceramico",
    title: "Tratamiento cerámico",
    text: "Un proceso en tres etapas para preparar, corregir y proteger la pintura.",
    points: ["Descontaminación de pintura", "Corrección de microrayones", "Recubrimiento cerámico"],
    icon: "shield",
    message: "Hola, quiero consultar por el tratamiento cerámico.",
  },
  {
    slug: "correccion-de-pintura",
    title: "Corrección de pintura / pulido",
    text: "Pulido orientado a corregir imperfecciones de la pintura y realzar su acabado.",
    icon: "polish",
    message: "Hola, quiero consultar por la corrección de pintura / pulido.",
  },
  {
    slug: "faros-y-barniz",
    title: "Corrección de rayones en faros y barniz",
    text: "Trabajo sobre rayones en los faros y en el barniz de la carrocería.",
    icon: "headlight",
    message: "Hola, quiero consultar por la corrección de rayones en faros y barniz.",
  },
  {
    slug: "ppf",
    title: "Instalación de PPF",
    text: "Instalación de película protectora de pintura (PPF) para cuidar la superficie de tu auto.",
    icon: "film",
    message: "Hola, quiero consultar por la instalación de PPF.",
  },
  {
    slug: "carwash",
    title: "Carwash",
    text: "Lavado de tu auto para mantenerlo limpio en el día a día.",
    icon: "drop",
    message: "Hola, quiero consultar por el servicio de carwash.",
  },
];

export const STEPS = [
  { n: "01", title: "Escríbenos por WhatsApp", text: "Cuéntanos qué servicio te interesa y cómo está tu auto." },
  { n: "02", title: "Coordinamos tu visita", text: "Conversamos contigo por WhatsApp para coordinar el día y la hora. Atendemos todos los días." },
  { n: "03", title: "Visítanos en Comas", text: "Te esperamos en Av. Metropolitana 809, Comas." },
];

export const FAQ = [
  {
    q: "¿Cómo consulto o coordino un servicio?",
    a: "Escríbenos por WhatsApp al +51 944 558 129 y cuéntanos qué necesitas para tu auto.",
  },
  {
    q: "¿Cuál es el horario de atención?",
    a: "Atendemos todos los días, de 9:00 a. m. a 10:00 p. m.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "En Av. Metropolitana 809, Comas 15314, Lima, Perú.",
  },
  {
    q: "¿Qué incluye el lavado de salón extremo?",
    a: "El lavado de salón extremo incluye el desmontaje de asientos y el retiro de la alfombra.",
  },
  {
    q: "¿Qué incluye el tratamiento cerámico?",
    a: "Incluye descontaminación de pintura, corrección de microrayones y recubrimiento cerámico.",
  },
];

export type Credit = { file: string; use: string; photographer: string; url: string };

export const CREDITS: Credit[] = [
  { file: "hero.webp", use: "Portada y Open Graph", photographer: "Melih Can", url: "https://www.pexels.com/photo/automotive-detailing-car-polishing-in-workshop-35149470/" },
  { file: "detailer.webp", use: "Detallado automotriz", photographer: "Bulatt", url: "https://www.pexels.com/photo/focused-car-detailer-working-on-vehicle-37809563/" },
  { file: "ppf.webp", use: "Instalación de PPF", photographer: "Bulatt", url: "https://www.pexels.com/photo/car-detailing-process-in-workshop-setting-31154218/" },
  { file: "foam.webp", use: "Carwash y lavado con espuma", photographer: "Erik Mclean", url: "https://www.pexels.com/photo/luxury-car-under-foam-at-car-wash-4876648/" },
  { file: "interior.webp", use: "Lavado de salón", photographer: "Khunkorn Laowisit", url: "https://www.pexels.com/photo/a-person-deep-cleaning-a-car-seat-5233285/" },
  { file: "headlight.webp", use: "Corrección de rayones en faros y barniz", photographer: "egeardaphotos", url: "https://www.pexels.com/photo/close-up-of-a-luxury-sports-car-headlight-40210885/" },
];
