import { useLanguage } from "@/context/LanguageContext";
import { PreviewHub } from "@/components/PreviewHub";
export default function TravelScreen() {
  const { t } = useLanguage();
  return <PreviewHub title={t("travelTitle")} subtitle={t("travelSubtitle")} note={t("previewNote")} items={[
    { icon:"airplane-outline", title:t("flights"), description:t("flightsDescription"), tag:"DEMO" },
    { icon:"train-outline", title:t("trains"), description:t("trainsDescription"), tag:"DEMO" },
    { icon:"bed-outline", title:t("hotels"), description:t("hotelsDescription"), tag:"DEMO" }
  ]}/>;
}