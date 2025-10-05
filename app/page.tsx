import { Approach } from "@/components/approach";
import { Clients } from "@/components/clients";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Grid } from "@/components/grid";
import { Hero } from "@/components/hero";
import { FloatingNav } from "@/components/ui/floating-nav";
import { RecentProjects } from "@/components/recent-projects";
import { navItems } from "@/data";
import { FadeIn } from "@/components/ui/fade-in";

const MainPage = () => {
  return (
    <main className="relative mx-auto flex flex-col items-center justify-center overflow-clip bg-black-100 px-5 sm:px-10">
      <FloatingNav navItems={navItems} />

      <div className="w-full max-w-7xl">
        <FadeIn><Hero /></FadeIn>
        <FadeIn delay={0.05}><Grid /></FadeIn>
        <FadeIn delay={0.1}><RecentProjects /></FadeIn>
        <FadeIn delay={0.15}><Clients /></FadeIn>
        <FadeIn delay={0.2}><Experience /></FadeIn>
        <FadeIn delay={0.25}><Approach /></FadeIn>
        <FadeIn delay={0.3}><Footer /></FadeIn>
      </div>
    </main>
  );
};

export default MainPage;
