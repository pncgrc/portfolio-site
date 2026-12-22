import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:flex lg:gap-6 lg:px-24">
      <Sidebar />
      <main className="lg:w-1/2 lg:py-6">
        <section className="min-h-screen" id="about">
          <h2>ABOUT</h2>
        </section>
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
