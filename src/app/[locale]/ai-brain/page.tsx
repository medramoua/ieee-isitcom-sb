import type { Metadata } from "next";
import AiBrainGame from "../../ai-brain/ai-brain-game";
import type { BrainLocale } from "../../ai-brain/ui-copy";
import "../../ai-brain/ai-brain.css";

type AiBrainPageProps = {
  params: Promise<{ locale: BrainLocale }>;
};

export async function generateMetadata({
  params,
}: AiBrainPageProps): Promise<Metadata> {
  const { locale } = await params;
  return locale === "fr"
    ? {
        title: "Au cœur de l'IA | Une aventure interactive",
        description:
          "Découvrez l'intelligence artificielle avec cinq leçons interactives, des défis ludiques et un quiz final.",
      }
    : {
        title: "Inside the AI Brain | An interactive AI learning adventure",
        description:
          "Explore artificial intelligence through five interactive lessons, playful challenges, and a final knowledge check.",
      };
}

export default async function AiBrainPage({ params }: AiBrainPageProps) {
  const { locale } = await params;
  return <AiBrainGame locale={locale} />;
}
