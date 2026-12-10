import { useLanguage } from "@/context/LanguageContext";
import { PreviewHub } from "@/components/PreviewHub";
export default function TaxiScreen() {
  const { t } = useLanguage();
  return <PreviewHub title={t("taxiTitle")} subtitle={t("taxiSubtitle")} note={t("previewNote")} items={[
    { icon:"car-outline", title:t("ride"), description:t("rideDescription"), tag:"DEMO" },
    { icon:"steering-wheel-outline", title:t("driver"), description:t("driverDescription"), tag:"SOON" }
  ]}/>;
}