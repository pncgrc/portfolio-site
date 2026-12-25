import About from "@/components/About";
import FeaturedProjects from "@/components/FeaturedProjects";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl p-6 md:px-12 lg:flex lg:gap-6">
      <Sidebar />
      <main className="lg:w-2/3">
        <About />
        <FeaturedProjects />
        <section className="mt-8 min-h-screen" id="experience">
          <h2 className="text-3xl">Experience</h2>
        </section>
      </main>
    </div>
  );
}
