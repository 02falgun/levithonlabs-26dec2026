import type { Metadata } from "next";
import ServicesView from "@/components/site/ServicesView";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Levithon Labs services across software & app development, AI research & technology, multimedia production and digital marketing & strategy.",
};

export default function FeaturesAliasPage() {
  return <ServicesView />;
}
