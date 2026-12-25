import type { Metadata } from "next";
import { ProviderPlatformOverview } from "../_components/provider-home";
import { ProviderShell, providerLocale } from "../_components/provider-shell";

export const metadata: Metadata = {
  title: "The clinical platform | ODRISC",
  robots: { index: false, follow: false },
};

export default async function ClinicalPlatformPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const locale = await providerLocale(params);
  return (
    <ProviderShell locale={locale} homepage>
      <ProviderPlatformOverview />
    </ProviderShell>
  );
}
