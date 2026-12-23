import About from "@/components/About";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl p-6 md:px-12 lg:flex lg:gap-6">
      <Sidebar />
      <main className="lg:w-2/3">
        <About />
        <section className="min-h-screen" id="projects">
          <h2>PROJECTS</h2>
        </section>
        <section className="min-h-screen" id="experience">
          <h2>EXPERIENCE</h2>
        </section>
      </main>
    </div>
  );
}
