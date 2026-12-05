import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { brandLook } from "@/components/HomeSections";
import { OpeningHoursList } from "@/components/OpeningHoursAccordion";
import { partnerBrands, type PartnerBrand } from "@/lib/brands";
import { siteConfig } from "@/lib/site";

const wrap = "mx-auto max-w-7xl px-6 sm:px-10";
const linkClass =
  "rounded-control focus-visible:outline-boliviana-forest font-semibold underline underline-offset-4 outline-offset-4 focus-visible:outline-2";

/** Opens in a new tab only for web links, not tel: or mailto:. */
const external = (href: string) =>
  href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

/** The café's own channels (transferred from Die Seele Boliviens), each a full-width tap target. */
function Channels() {
  const t = useTranslations("contact");
  const instagram = partnerBrands.find(
    (b) => b.id === "dieSeeleBoliviens",
  )!.external;

  const channels = [
    {
      label: t("call"),
      value: siteConfig.phone.display,
      href: `tel:${siteConfig.phone.href}`,
      Icon: Phone,
    },
    {
      label: "WhatsApp",
      value: siteConfig.phone.display,
      href: `https://wa.me/${siteConfig.phone.href.replace("+", "")}`,
      Icon: MessageCircle,
    },
    {
      label: t("email"),
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      Icon: Mail,
    },
    {
      label: "Instagram",
      value: instagram.instagramHandle,
      href: instagram.instagramUrl,
      Icon: ArrowUpRight,
    },
    {
      label: "Facebook",
      value: siteConfig.name,
      href: siteConfig.facebookUrl,
      Icon: ArrowUpRight,
    },
  ];

  return (
    <ul className="divide-boliviana-ink/15 border-boliviana-ink/15 divide-y border-y">
      {channels.map(({ label, value, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...external(href)}
            className="group focus-visible:outline-boliviana-forest hover:bg-boliviana-ink/5 flex items-center justify-between gap-4 px-2 py-5 -outline-offset-2 focus-visible:outline-2"
          >
            <span className="min-w-0">
              <span className="font-display block text-2xl font-bold">
                {label}
              </span>
              <span className="text-boliviana-ink/70 block break-words">
                {value}
              </span>
            </span>
            <span className="bg-boliviana-forest text-boliviana-salt group-hover:bg-boliviana-gold group-hover:text-boliviana-ink flex size-11 shrink-0 items-center justify-center rounded-full">
              <Icon aria-hidden="true" className="size-5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Address, hours and directions. A link to Maps, no embed, so nothing contacts Google on load. */
function Visit() {
  const tHome = useTranslations("home");
  const tHours = useTranslations("hours");

  return (
    <div className="bg-boliviana-gold rounded-3xl p-8 sm:p-10">
      <h2 className="font-display text-3xl font-bold tracking-tight">
        {tHome("visitTitle")}
      </h2>
      <address className="mt-4 text-xl not-italic">
        {siteConfig.address.streetAddress}
        <br />
        {siteConfig.address.postalCode} {siteConfig.address.addressLocality}
      </address>
      <h3 className="mt-8 font-semibold">{tHours("title")}</h3>
      <OpeningHoursList className="mt-2 space-y-1" />
      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-control bg-boliviana-ink text-boliviana-salt hover:bg-boliviana-forest focus-visible:outline-boliviana-ink mt-8 inline-block px-6 py-3.5 font-semibold outline-offset-4 focus-visible:outline-2"
      >
        {tHome("directions")}
      </a>
    </div>
  );
}

function BrandCard({ brand }: { brand: PartnerBrand }) {
  const t = useTranslations(`about.brands.${brand.id}`);
  const { email, phone, instagramUrl, facebookUrl } = brand.external;
  const links = [
    email && [`mailto:${email}`, email],
    phone && [`tel:${phone.href}`, phone.display],
    [instagramUrl, "Instagram"],
    facebookUrl && [facebookUrl, "Facebook"],
  ].filter(Boolean) as [string, string][];

  return (
    <li className="border-boliviana-ink/15 flex flex-col rounded-3xl border bg-white p-8">
      <span
        aria-hidden="true"
        className={`mb-4 block h-1.5 w-16 rounded-full ${brandLook[brand.id].tone}`}
      />
      <h3 className="font-display text-2xl font-bold">{t("name")}</h3>
      <p className="text-boliviana-ink/80 mt-2 mb-6">{t("blurb")}</p>
      <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map(([href, label]) => (
          <li key={href}>
            <a href={href} {...external(href)} className={linkClass}>
              {label}
              <span className="sr-only">: {t("name")}</span>
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** Contact page: the café's own channels and address, then Caraya's and MiskiSimi's. */
export function ContactDetails() {
  const t = useTranslations("contact");

  return (
    <main id="main-content" className="flex-1">
      <header className="bg-boliviana-forest text-boliviana-salt">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="font-display text-5xl leading-[0.98] font-bold tracking-tight sm:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-balance">{t("intro")}</p>
        </div>
      </header>

      <div
        className={`${wrap} grid items-start gap-10 py-12 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-16`}
      >
        <Channels />
        <Visit />
      </div>

      <section className={`${wrap} pb-16 sm:pb-24`}>
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          {t("brandsHeading")}
        </h2>
        <p className="text-boliviana-ink/80 mt-4 max-w-2xl text-lg">
          {t("brandsIntro")}
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {partnerBrands
            .filter((brand) => brand.id !== "dieSeeleBoliviens")
            .map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
        </ul>
      </section>
    </main>
  );
}
