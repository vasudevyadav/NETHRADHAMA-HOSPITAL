import type { Metadata } from "next";
import { EquipmentPageContent } from "@/components/equipment/equipment-page";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export const metadata: Metadata = { title: "Eye-Care Equipment & Technology | Nethradhama", description: "Explore diagnostic and treatment technology used across Nethradhama eye-care services." };

export default function EquipmentPage() { return <HomeInteractions><ScrollReveal /><div className="overflow-clip"><Header /><main id="top"><EquipmentPageContent /></main><Footer /></div></HomeInteractions>; }
