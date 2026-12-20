import Image from "next/image";
import Link from "next/link";
import { BIZ, FAQ, SERVICES, STEPS, WA_URL, waLink } from "@/lib/info";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Reveal, MaskReveal } from "@/components/Reveal";
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  InstagramIcon,
  LinkIcon,
  PhoneIcon,
  PinIcon,
  PlusIcon,
  ServiceIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/Icons";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const RIBBON = [
  "Detallado automotriz",
  "Lavado de salón",
  "Tratamiento cerámico",
  "Corrección de pintura",
  "Faros y barniz",
  "Instalación de PPF",
  "Carwash",
  "Comas · Lima",
];

const SOCIALS = [
  { href: BIZ.instagram, label: "Instagram", handle: "@carwashlafamilia", Icon: InstagramIcon },
  { href: BIZ.tiktok, label: "TikTok", handle: "@autolavado_la_familia", Icon: TikTokIcon },
  { href: BIZ.linktree, label: "Linktree", handle: "Detailing_lafamilia", Icon: LinkIcon },
];

const btnPrimary =
  "group shine inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-amber px-7 text-base font-bold text-carbon shadow-[0_18px_40px_-16px_rgba(224,159,62,0.7)] transition hover:-translate-y-0.5 hover:bg-amber-soft";
const btnGhost =
  "group inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-silver/25 bg-white/[0.03] px-7 text-base font-bold text-silver backdrop-blur transition hover:border-amber/70 hover:text-amber";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <SiteHeader />
      <main id="contenido">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="hero-bg relative overflow-hidden pb-12 pt-24 sm:pt-28 lg:pb-24 lg:pt-36">
          <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14">
            <div>
              <p className="rise inline-flex items-center gap-2 rounded-full border border-silver/15 bg-graphite/70 px-3.5 py-1.5 text-[0.8rem] font-semibold text-silver backdrop-blur">
                <PinIcon className="h-4 w-4 text-amber" />
                Detallado automotriz y carwash · Comas
              </p>
              <h1 id="hero-title" className="mt-5 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] min-[400px]:text-[2.9rem] sm:text-6xl lg:text-[4.4rem]">
                <span className="line"><span className="metal-text">Tu auto,</span></span>
                <span className="line"><span style={{ animationDelay: "90ms" }} className="metal-text">cuidado con</span></span>
                <span className="line"><span style={{ animationDelay: "180ms" }} className="text-amber">precisión.</span></span>
              </h1>
              <p className="rise mt-6 max-w-xl text-[1.02rem] leading-relaxed text-steel sm:text-lg" style={{ animationDelay: "200ms" }}>
                En <strong className="font-semibold text-silver">Carwash/Detailing La Familia</strong> trabajamos el detallado automotriz, el lavado de salón, el tratamiento cerámico, la corrección de pintura y la instalación de PPF en Av. Metropolitana 809, Comas.
              </p>
              <div className="rise mt-7 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "280ms" }}>
                <a href={WA_URL} {...ext} className={btnPrimary}>
                  <WhatsAppIcon className="h-6 w-6" />
                  Consulta por WhatsApp
                </a>
                <a href="#servicios" className={btnGhost}>
                  Ver servicios
                  <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              </div>
              <dl className="rise mt-8 grid grid-cols-2 gap-3 text-sm" style={{ animationDelay: "360ms" }}>
                <div className="rounded-2xl border border-line bg-graphite/60 p-3.5">
                  <dt className="flex items-center gap-1.5 text-steel"><ClockIcon className="h-4 w-4 text-amber" /> Horario</dt>
                  <dd className="mt-1 font-semibold text-silver">Todos los días<br /><span className="whitespace-nowrap">9:00 a. m. –</span> <span className="whitespace-nowrap">10:00 p. m.</span></dd>
                </div>
                <div className="rounded-2xl border border-line bg-graphite/60 p-3.5">
                  <dt className="flex items-center gap-1.5 text-steel"><PinIcon className="h-4 w-4 text-amber" /> Dirección</dt>
                  <dd className="mt-1 font-semibold text-silver"><span className="whitespace-nowrap">Av. Metropolitana</span> <span className="whitespace-nowrap">809</span><br />Comas, Lima</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div aria-hidden="true" className="amber-glow absolute -inset-8 -z-10 opacity-70 blur-2xl" />
              <div className="photo-frame img-zoom aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]">
                <Image
                  src="/images/hero.webp"
                  alt="Técnico puliendo la carrocería de un auto con una pulidora en un taller"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 448px, 92vw"
                  className="object-cover object-[55%_45%]"
                />
              </div>
              <div className="rise absolute -bottom-5 left-3 right-3 flex items-center gap-3 rounded-2xl border border-silver/15 bg-carbon/80 p-3.5 shadow-2xl backdrop-blur-xl sm:left-6 sm:right-auto sm:max-w-xs" style={{ animationDelay: "480ms" }}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber">
                  <ServiceIcon name="shield" className="h-6 w-6" />
                </span>
                <p className="text-sm leading-snug text-steel">
                  <span className="block font-display font-bold text-silver">Tratamiento cerámico</span>
                  Descontaminación, corrección de microrayones y recubrimiento
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CINTA */}
        <div className="marquee overflow-hidden border-y border-line bg-graphite py-4" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <ul key={k} className="flex items-center">
                {RIBBON.map((t) => (
                  <li key={t} className="flex items-center gap-6 whitespace-nowrap px-6 font-display text-sm font-semibold uppercase tracking-[0.2em] text-silver/80">
                    {t}
                    <span className="h-1.5 w-1.5 rotate-45 bg-amber" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* SERVICIOS */}
        <section id="servicios" aria-labelledby="servicios-title" className="relative py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Servicios</p>
              <h2 id="servicios-title" className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Cuidado integral para <span className="text-amber">tu auto</span>
              </h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-steel">
                Elige el servicio que te interesa y consúltanos directamente por WhatsApp.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {SERVICES.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className="svc-card flex flex-col rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-wrap flex h-13 w-13 items-center justify-center rounded-2xl border border-amber/25 bg-amber/10 text-amber">
                      <ServiceIcon name={s.icon} />
                    </span>
                    <span aria-hidden="true" className="font-display text-sm font-semibold tracking-[0.2em] text-steel/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.3rem] font-bold leading-snug text-silver">{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-steel">{s.text}</p>
                  {s.points && (
                    <ul className="mt-4 space-y-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-[0.95rem] text-silver/90">
                          <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-amber" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href={waLink(s.message)}
                    {...ext}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-5 text-[0.95rem] font-bold text-amber underline-offset-4 hover:underline"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Consultar por WhatsApp
                    <span className="sr-only"> sobre {s.title}</span>
                  </a>
                </Reveal>
              ))}
              <Reveal as="li" delay={0.16} className="flex flex-col justify-between rounded-3xl border border-amber/30 bg-gradient-to-br from-amber/15 via-graphite to-graphite p-6">
                <div>
                  <p className="eyebrow">¿Tienes dudas?</p>
                  <h3 className="mt-4 font-display text-[1.3rem] font-bold leading-snug text-silver">Cuéntanos cómo está tu auto</h3>
                  <p className="mt-2.5 leading-relaxed text-steel">Escríbenos por WhatsApp y te orientamos sobre el servicio que necesitas.</p>
                </div>
                <a href={waLink("Hola, quisiera orientación sobre qué servicio necesita mi auto.")} {...ext} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber px-5 font-bold text-carbon transition hover:bg-amber-soft">
                  <WhatsAppIcon className="h-5 w-5" />
                  Escribir ahora
                </a>
              </Reveal>
            </ul>
          </div>
        </section>

        {/* ESPECIALIDADES */}
        <section id="especialidades" aria-labelledby="esp-title" className="relative overflow-hidden border-y border-line bg-graphite/50 py-20 lg:py-28">
          <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Especialidades</p>
              <h2 id="esp-title" className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Del interior a la <span className="text-amber">pintura</span>
              </h2>
            </Reveal>

            {/* Detallado */}
            <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <MaskReveal from="left" className="photo-frame img-zoom relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/detailer.webp"
                  alt="Detailer trabajando con una pulidora sobre la pintura de un auto rojo"
                  fill
                  sizes="(min-width: 1024px) 540px, 92vw"
                  className="object-cover object-[50%_30%]"
                />
              </MaskReveal>
              <Reveal delay={0.1}>
                <p className="font-display text-sm font-semibold tracking-[0.2em] text-amber">01 · DETALLADO</p>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Detallado automotriz y corrección de pintura</h3>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-steel">
                  El detallado automotriz es el corazón de nuestro trabajo. Con la corrección de pintura y el pulido trabajamos el acabado de la carrocería, y también corregimos rayones en faros y barniz.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {["Detallado automotriz", "Corrección de pintura / pulido", "Corrección de rayones en faros y barniz"].map((t) => (
                    <li key={t} className="flex items-start gap-2.5 rounded-xl border border-line bg-carbon/50 px-3.5 py-3 text-[0.95rem] text-silver/90">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-amber" />
                      {t}
                    </li>
                  ))}
                </ul>
                <a href={waLink("Hola, quiero consultar por el detallado automotriz y la corrección de pintura.")} {...ext} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-amber/50 px-5 font-bold text-amber transition hover:bg-amber hover:text-carbon">
                  <WhatsAppIcon className="h-5 w-5" />
                  Consultar detallado
                </a>
              </Reveal>
            </div>

            {/* Salón + faros */}
            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-24 lg:gap-6">
              <Reveal className="overflow-hidden rounded-3xl border border-line bg-carbon/60">
                <div className="img-zoom relative aspect-[3/2]">
                  <Image src="/images/interior.webp" alt="Limpieza profunda de un asiento de tela con boquilla de aspirado" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover" />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="font-display text-sm font-semibold tracking-[0.2em] text-amber">02 · INTERIOR</p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">Lavado de salón</h3>
                  <p className="mt-3 leading-relaxed text-steel">
                    Limpieza del interior de tu auto. Para una limpieza más profunda, el lavado de salón extremo incluye el desmontaje de asientos y el retiro de la alfombra.
                  </p>
                  <a href={waLink("Hola, quiero consultar por el lavado de salón de mi auto.")} {...ext} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-amber underline-offset-4 hover:underline">
                    <WhatsAppIcon className="h-5 w-5" /> Consultar lavado de salón
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="overflow-hidden rounded-3xl border border-line bg-carbon/60">
                <div className="img-zoom relative aspect-[3/2]">
                  <Image src="/images/headlight.webp" alt="Primer plano del faro de un auto deportivo oscuro" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_55%]" />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="font-display text-sm font-semibold tracking-[0.2em] text-amber">03 · FAROS Y BARNIZ</p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">Corrección de rayones en faros y barniz</h3>
                  <p className="mt-3 leading-relaxed text-steel">
                    Trabajamos los rayones en los faros y en el barniz para recuperar un acabado más limpio y uniforme.
                  </p>
                  <a href={waLink("Hola, quiero consultar por la corrección de rayones en faros y barniz.")} {...ext} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-amber underline-offset-4 hover:underline">
                    <WhatsAppIcon className="h-5 w-5" /> Consultar faros y barniz
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Cerámico + PPF */}
            <div className="mt-16 grid items-center gap-8 lg:mt-24 lg:grid-cols-2 lg:gap-14">
              <Reveal className="lg:order-2">
                <MaskReveal from="right" className="photo-frame img-zoom relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    src="/images/ppf.webp"
                    alt="Dos técnicos aplicando una película protectora sobre el frente de un auto negro"
                    fill
                    sizes="(min-width: 1024px) 540px, 92vw"
                    className="object-cover object-[50%_40%]"
                  />
                </MaskReveal>
              </Reveal>
              <Reveal delay={0.1} className="lg:order-1">
                <p className="font-display text-sm font-semibold tracking-[0.2em] text-amber">04 · PROTECCIÓN</p>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Tratamiento cerámico e instalación de PPF</h3>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-steel">
                  El tratamiento cerámico se realiza en tres etapas: descontaminación de pintura, corrección de microrayones y recubrimiento cerámico. También instalamos PPF (película protectora de pintura).
                </p>
                <ol className="mt-6 space-y-3">
                  {["Descontaminación de pintura", "Corrección de microrayones", "Recubrimiento cerámico"].map((t, i) => (
                    <li key={t} className="flex items-center gap-4 rounded-xl border border-line bg-carbon/50 px-4 py-3">
                      <span className="font-display text-lg font-bold text-amber">0{i + 1}</span>
                      <span className="font-semibold text-silver/90">{t}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={waLink("Hola, quiero consultar por el tratamiento cerámico.")} {...ext} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber px-5 font-bold text-carbon transition hover:bg-amber-soft">
                    <WhatsAppIcon className="h-5 w-5" /> Tratamiento cerámico
                  </a>
                  <a href={waLink("Hola, quiero consultar por la instalación de PPF.")} {...ext} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-silver/25 px-5 font-bold text-silver transition hover:border-amber/70 hover:text-amber">
                    <WhatsAppIcon className="h-5 w-5" /> Instalación de PPF
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CARWASH */}
        <section aria-labelledby="carwash-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-line">
              <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
                <Image src="/images/foam.webp" alt="Auto oscuro cubierto de espuma durante un lavado" fill sizes="(min-width: 1152px) 1112px, 92vw" className="object-cover object-[50%_55%]" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/10 sm:bg-gradient-to-r sm:from-carbon/95 sm:via-carbon/60 sm:to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:inset-y-0 sm:flex sm:max-w-lg sm:flex-col sm:justify-center sm:p-10 lg:p-14">
                <p className="eyebrow">Carwash</p>
                <h2 id="carwash-title" className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">También lavamos tu auto</h2>
                <p className="mt-3 leading-relaxed text-silver/85">
                  Además del detallado, ofrecemos servicio de carwash. Atendemos todos los días de 9:00 a. m. a 10:00 p. m.
                </p>
                <a href={waLink("Hola, quiero consultar por el servicio de carwash.")} {...ext} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-amber px-6 font-bold text-carbon transition hover:bg-amber-soft">
                  <WhatsAppIcon className="h-5 w-5" /> Consultar carwash
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PROCESO */}
        <section id="proceso" aria-labelledby="proceso-title" className="border-y border-line bg-graphite/50 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Cómo coordinar</p>
              <h2 id="proceso-title" className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Tres pasos para <span className="text-amber">empezar</span>
              </h2>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 0.1} className="relative rounded-3xl border border-line bg-carbon/60 p-6 lg:p-7">
                  <span className="font-display text-5xl font-bold text-amber/80">{s.n}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-silver">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* UBICACIÓN */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Ubicación y horario</p>
              <h2 id="ubicacion-title" className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Te esperamos en <span className="text-amber">Comas</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
              <Reveal className="flex flex-col gap-4">
                <div className="rounded-3xl border border-line bg-graphite p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-silver"><PinIcon className="h-5 w-5 text-amber" /> Dirección</h3>
                  <address className="mt-2 not-italic leading-relaxed text-steel">
                    {BIZ.street}<br />{BIZ.locality} {BIZ.postalCode}, Lima, Perú
                  </address>
                  <a href={BIZ.maps} {...ext} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full border border-silver/25 px-5 font-bold text-silver transition hover:border-amber/70 hover:text-amber">
                    Cómo llegar <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
                <div className="rounded-3xl border border-line bg-graphite p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-silver"><ClockIcon className="h-5 w-5 text-amber" /> Horario</h3>
                  <p className="mt-3 flex items-center justify-between gap-3 border-b border-line pb-3 text-steel">
                    <span>Lunes a domingo</span>
                    <span className="text-right font-semibold text-silver"><span className="whitespace-nowrap">9:00 a. m. –</span> <span className="whitespace-nowrap">10:00 p. m.</span></span>
                  </p>
                  <p className="mt-3 text-sm text-steel">Atendemos todos los días.</p>
                </div>
                <div className="rounded-3xl border border-line bg-graphite p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-silver"><PhoneIcon className="h-5 w-5 text-amber" /> Contacto</h3>
                  <p className="mt-2">
                    <a href={`tel:${BIZ.phoneTel}`} className="inline-flex min-h-11 items-center font-display text-2xl font-bold text-silver underline-offset-4 hover:underline">{BIZ.phoneDisplay}</a>
                  </p>
                  <a href={waLink("Hola, quiero consultar por los servicios de Detailing La Familia y coordinar una visita.")} {...ext} className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-5 font-bold text-carbon transition hover:bg-amber-soft">
                    <WhatsAppIcon className="h-5 w-5" /> Escribir por WhatsApp
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="relative min-h-[22rem] overflow-hidden rounded-3xl border border-line bg-graphite">
                <iframe
                  title="Mapa de ubicación de Carwash/Detailing La Familia en Av. Metropolitana 809, Comas"
                  src={BIZ.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
                />
              </Reveal>
            </div>

            <Reveal className="mt-10">
              <h3 className="font-display text-lg font-bold text-silver">Síguenos en redes</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {SOCIALS.map(({ href, label, handle, Icon }) => (
                  <li key={href}>
                    <a href={href} {...ext} className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-graphite px-4 py-3 transition hover:border-amber/50">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber/10 text-amber"><Icon /></span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-silver">{label}</span>
                        <span className="block truncate text-sm text-steel">{handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* PREGUNTAS */}
        <section id="preguntas" aria-labelledby="faq-title" className="border-t border-line bg-graphite/50 py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="eyebrow">Preguntas frecuentes</p>
              <h2 id="faq-title" className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Resolvemos tus <span className="text-amber">dudas</span>
              </h2>
            </Reveal>
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.05}>
                  <details className="faq group rounded-2xl border border-line bg-carbon/60 px-5 open:border-amber/30">
                    <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-display text-[1.05rem] font-semibold text-silver">
                      {f.q}
                      <span aria-hidden="true" className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber/40 text-amber">
                        <PlusIcon className="h-4 w-4" />
                      </span>
                    </summary>
                    <p className="pb-5 leading-relaxed text-steel">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section aria-labelledby="cta-title" className="relative overflow-hidden py-20 lg:py-28">
          <div aria-hidden="true" className="amber-glow absolute left-1/2 top-1/2 -z-0 h-[30rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-40 blur-3xl" />
          <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
            <h2 id="cta-title" className="font-display text-[2.2rem] font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              ¿Listo para darle a tu auto el <span className="text-amber">cuidado que merece</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[1.02rem] leading-relaxed text-steel">
              Escríbenos por WhatsApp al {BIZ.phoneDisplay} y cuéntanos qué servicio buscas.
            </p>
            <a href={WA_URL} {...ext} className={`${btnPrimary} mt-8`}>
              <WhatsAppIcon className="h-6 w-6" />
              Consulta por WhatsApp
            </a>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line bg-graphite pb-24 pt-14 sm:pb-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold text-silver">Detailing <span className="text-amber">La Familia</span></p>
            <p className="mt-1 text-sm text-steel">Carwash/Detailing La Familia · Comas, Lima</p>
            <a href={WA_URL} {...ext} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-silver/20 px-4 text-sm font-semibold text-silver transition hover:border-amber/60 hover:text-amber">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp {BIZ.phoneDisplay}
            </a>
            <ul className="mt-5 flex gap-2">
              {SOCIALS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a href={href} {...ext} aria-label={`${label} de Detailing La Familia`} className="flex h-11 w-11 items-center justify-center rounded-full border border-silver/15 text-steel transition hover:border-amber/60 hover:text-amber">
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm leading-relaxed text-steel">
            <h2 className="font-display font-bold uppercase tracking-[0.16em] text-silver">Ubicación</h2>
            <p className="mt-3">{BIZ.street}<br />{BIZ.locality} {BIZ.postalCode}, Lima, Perú</p>
            <p className="mt-2"><a href={`tel:${BIZ.phoneTel}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{BIZ.phoneDisplay}</a></p>
          </div>
          <div className="text-sm leading-relaxed text-steel">
            <h2 className="font-display font-bold uppercase tracking-[0.16em] text-silver">Horario</h2>
            <p className="mt-3">Todos los días<br />9:00 a. m. – 10:00 p. m.</p>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-line px-5 pt-6 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>Sitio de demostración · <Link href="/creditos" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-silver">Créditos de fotos</Link></p>
          <p>Diseñado por <a href="https://bitanalitica.com" {...ext} className="inline-flex min-h-11 items-center font-bold text-silver underline underline-offset-4 hover:text-amber">Bitanalitica.com</a></p>
        </div>
      </footer>
      <WhatsAppFab />
    </>
  );
}
