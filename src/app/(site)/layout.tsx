import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteEffects from "@/components/SiteEffects";
import config from "@/config/config.json";

const baseUrl = config.site.base_url.replace(/\/$/, "");

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: config.site.title,
  legalName: config.params.legal_name,
  url: baseUrl,
  logo: `${baseUrl}${config.site.logo}`,
  foundingDate: config.params.established,
  email: config.params.footer_email,
  telephone: config.params.footer_phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "04, Sardanagar",
    addressLocality: "Janakpurdham",
    addressCountry: "NP",
  },
  description: config.metadata.meta_description,
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Header />
      <main id="main-content" className="overflow-x-hidden md:overflow-x-auto">
        {children}
      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}
