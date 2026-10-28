import type { Metadata } from "next";
import { EducationPageContent } from "@/components/education/education-page";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export const metadata: Metadata = { title: "Ophthalmology Education & Fellowships | Nethradhama", description: "Explore DNB ophthalmology, fellowship and continuing eye-care education opportunities at Nethradhama." };

export default function EducationPage() { return <HomeInteractions><ScrollReveal /><div className="overflow-clip"><Header /><main id="top"><EducationPageContent /></main><Footer /></div></HomeInteractions>; }
