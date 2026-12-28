import type { Metadata } from "next";
import { CardStudio } from "@/components/CardStudio";

export const metadata: Metadata = {
  title: "Studio — Cardmaker",
  description: "Edit and export your digital business card as a crisp PNG.",
};

export default function CreatePage() {
  return <CardStudio />;
}
