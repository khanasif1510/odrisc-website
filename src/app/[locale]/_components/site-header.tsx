"use client";

import Image from "next/image";


import { SiteMobileMenu } from "@/components/patient-mobile-menu";
import { ScrollAwareSiteHeader } from "@/components/scroll-aware-site-header";

import { BrandMark } from "./brand-mark";

type NavItem = Readonly<{ label: string; href: string }>;

type SiteHeaderProps = Readonly<{
  locale: string;
  audience: "patient" | "provider";
  items: readonly NavItem[];
}>;

export function SiteHeader({ locale, audience, items }: SiteHeaderProps) {
  const prefix = locale === "en" ? "" : `/${locale}`;
  const otherPath = audience === "patient" ? "providers" : "patients";
  const homePath = audience === "patient" ? "patients" : "providers";
  const visibleItems = audience === "patient" ? [] : items;
  return (
    <ScrollAwareSiteHeader audience={audience}>
      <a
        className="brand-link"
        href={`${prefix}/${homePath}/`}
        aria-label={`ODRISC ${audience} home`}
      >
        <BrandMark />
      </a>
      {audience === "patient" ? (
        <a className="site-header-centre-link" href={`${prefix}/about/`}>
          WHY ODRISC
        </a>
      ) : null}
      <SiteMobileMenu prefix={prefix} audience={audience} />
      <nav
        id="site-navigation"
        className="site-nav"
        aria-label={`${audience} navigation`}
      >
        {audience === "provider" ? (
          <div className="provider-nav-links">
            {visibleItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        ) : null}
        <a className="audience-switch" href={`${prefix}/${otherPath}/`}>
          <Image
            className="audience-switch-icon"
            src="/brand/website-icon.svg"
            alt=""
            width={34}
            height={36}
          />
          <span>{audience === "patient" ? "For Clinicians" : "For Patients"}</span>
        </a>
      </nav>
    </ScrollAwareSiteHeader>
  );
}
