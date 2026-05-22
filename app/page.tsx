import HeroSection from "@/components/HeroSection";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="relative">
      {/* Toggle fixed in top-right */}
      <div className="fixed top-5 right-6 z-50">
        <ThemeToggle />
      </div>
      <HeroSection />
    </main>
  );
}
