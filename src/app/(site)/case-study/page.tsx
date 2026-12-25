import type { Metadata } from "next";
import PortfolioView from "@/components/site/PortfolioView";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore selected websites, digital platforms, SaaS systems and peer-reviewed AI research created by Levithon Labs.",
};

export default function CaseStudyAliasPage() {
  return <PortfolioView />;
}
