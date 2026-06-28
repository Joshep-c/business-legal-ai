import { Hero } from "@/components/landing/Hero";
import { CategoryGrid } from "@/components/landing/CategoryGrid";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <Hero />
      <CategoryGrid />
    </div>
  );
}
