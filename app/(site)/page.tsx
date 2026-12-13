import Hero from "@/components/site/Hero";
import Marquee from "@/components/ui/Marquee";
import CollectionsSection from "@/components/site/CollectionsSection";
import HeritageSection from "@/components/site/HeritageSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={["Gold", "Silver", "Bridal", "Heritage", "Handcrafted", "Hallmarked"]}
        className="border-y border-gold/15 py-6 text-gold-light/80"
      />
      <CollectionsSection />
      <HeritageSection />
    </>
  );
}
