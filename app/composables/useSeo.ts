const siteUrl = "https://diogo-andrade.org/";
const logo = new URL("/branding/logo-da.webp", siteUrl).href;

export function useSeo(title: string, description: string) {
  const path = useRoute().path.replace(/\/+$/, "") || "/";
  const canonical = new URL(path, siteUrl).href;

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonical,
    ogType: "website",
    ogSiteName: "Diogo Andrade",
    ogLocale: "fr_FR",
    ogImage: logo,
    ogImageWidth: 1254,
    ogImageHeight: 1254,
    ogImageAlt: "Monogramme de Diogo Andrade",
    twitterCard: "summary",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: logo,
    twitterImageAlt: "Monogramme de Diogo Andrade"
  });

  useHead({ link: [{ rel: "canonical", href: canonical }] });
  return canonical;
}
