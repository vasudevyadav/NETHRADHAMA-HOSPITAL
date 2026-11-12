import { MarketingPage } from "@/components/marketing/marketing-page";
import type { MarketingPage as MarketingPageData } from "@/data/marketing-pages";

const article: MarketingPageData = {
  slug: "robotic-cataract-surgery",
  eyebrow: "Cataract · Patient guide",
  title: "Robotic cataract surgery.",
  accent: "A clearer guide.",
  description: "Understand laser-assisted cataract surgery, its benefits, procedure, recovery and important considerations.",
  image: "/reference/assets/blog/robotic-cataract-surgery.jpg",
  imageAlt: "Robotic cataract surgery procedure",
  highlights: [
    { title: "Computer-guided precision", description: "Imaging and laser technology support selected surgical steps." },
    { title: "Personalised planning", description: "Your surgeon recommends an approach based on your eyes and needs." },
    { title: "Supported recovery", description: "Clear aftercare instructions and follow-up help protect healing." },
  ],
  steps: [
    { title: "Complete evaluation", description: "Measurements help determine suitability and lens options." },
    { title: "Surgery and discharge", description: "The procedure is usually completed as day care." },
    { title: "Follow aftercare", description: "Use prescribed drops and attend planned reviews." },
  ],
};

export const metadata = { title: "Robotic Cataract Surgery Guide | Nethradhama", description: article.description };

export default function RoboticCataractSurgeryPage() {
  return <MarketingPage page={article} />;
}
