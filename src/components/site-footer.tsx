"use client";

import BeamWordmarkFooter from "@/components/ui/beam-wordmark-footer";
import { useMessages } from "@/content/i18n";

export function SiteFooter() {
  const t = useMessages();

  const columns = [
    {
      title: t.footer.explore,
      links: [
        { label: t.nav.work, href: "/work" },
        { label: t.nav.services, href: "/service" },
        { label: t.nav.about, href: "/about" },
        { label: t.nav.contact, href: "/contact" },
      ],
    },
    {
      title: t.footer.services,
      links: t.serviceOfferings.slice(0, 4).map((s) => ({
        label: s.title,
        href: "/service",
      })),
    },
  ];

  return (
    <BeamWordmarkFooter
      brand={t.company.name}
      wordmark="DESH BANGLA SOLUTIONS"
      company={t.company.name}
      year={2026}
      accent="#1fa463"
      wordTop="#0f6b47"
      wordFoot="#06140e"
      background="#06140e"
      ink="#eef5f1"
      muted="#8fa39a"
      cut={0.12}
      socials={[
        { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
        { label: "GitHub", href: "https://github.com/", icon: "github" },
        { label: "X", href: "https://x.com/", icon: "x" },
        { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
      ]}
      credits={[
        {
          lead: "",
          label: t.company.email,
          href: `mailto:${t.company.email}`,
        },
        {
          lead: "",
          label: `${t.company.locations.join(" & ")} · ${t.footer.remote}`,
        },
        {
          lead: "",
          label: t.footer.replyLine,
        },
      ]}
      columns={columns}
      fontSans="var(--font-inter), var(--font-noto-bengali), ui-sans-serif, system-ui, sans-serif"
      className="w-full"
    />
  );
}
