const siteUrl = "https://diogo-andrade.org/";
const logo = new URL("/branding/logo-da.webp", siteUrl).href;

type SeoOptions = {
  type?: "website" | "article";
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export function useSeo(title: string, description: string, options: SeoOptions = {}) {
  const path = useRoute().path.replace(/\/+$/, "") || "/";
  const canonical = new URL(path, siteUrl).href;
  const image = options.image;
  const socialImage = image ? new URL(image.src, siteUrl).href : logo;
  const imageAlt = image?.alt ?? "Monogramme de Diogo Andrade";

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonical,
    ogType: options.type ?? "website",
    ogSiteName: "Diogo Andrade",
    ogLocale: "fr_FR",
    ogImage: socialImage,
    ogImageWidth: image?.width ?? 1254,
    ogImageHeight: image?.height ?? 1254,
    ogImageAlt: imageAlt,
    twitterCard: image ? "summary_large_image" : "summary",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: socialImage,
    twitterImageAlt: imageAlt
  });

  useHead({ link: [{ rel: "canonical", href: canonical }] });
  return canonical;
}
