import { useLanguage } from "@/context/LanguageContext";
import { PreviewHub } from "@/components/PreviewHub";
export default function ExploreScreen() {
  const { t } = useLanguage();
  return <PreviewHub title={t("exploreTitle")} subtitle={t("exploreSubtitle")} note={t("previewNote")} items={[
    { icon:"storefront-outline", title:t("marketplace"), description:t("marketplaceDescription"), tag:"DEMO" },
    { icon:"pricetag-outline", title:t("classifieds"), description:t("classifiedsDescription"), tag:"SOON" },
    { icon:"business-outline", title:t("businessDirectory"), description:t("businessDescription"), tag:"SOON" },
    { icon:"construct-outline", title:t("localServices"), description:t("servicesDescription"), tag:"SOON" },
    { icon:"megaphone-outline", title:t("advertising"), description:t("advertisingDescription"), tag:"SOON" }
  ]}/>;
}