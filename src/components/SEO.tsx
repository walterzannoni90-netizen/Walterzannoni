import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description?: string;
  ogImage?: string;
  ogType?: string;
  path?: string;
  noIndex?: boolean;
}

const SITE_NAME = "Walter Zannoni";
const BASE_URL = "https://walterzannoni.com";
const DEFAULT_DESC = "Walter Zannoni, imprenditore tech a Napoli: siti, web app, AI e cybersecurity.";

export function SEO({ title, description = DEFAULT_DESC, ogImage = "/projects/logo.webp", ogType = "website", path = "", noIndex = false }: SEOProps) {
  const fullTitle = title === SITE_NAME ? "Walter Zannoni — Imprenditore Tech, AI & Web | Napoli" : `${title} | ${SITE_NAME}`;
  const url = `${BASE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:locale" content="it_IT" />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${BASE_URL}${ogImage}`} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${BASE_URL}${ogImage}`} />
    </Helmet>
  );
}
