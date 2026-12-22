import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 md:px-12 lg:px-24 lg:flex">
      <Sidebar />
      <main className="lg:w-1/2 lg:py-6">
        <section className="min-h-screen" id="about"></section>
        <section className="min-h-screen" id="projects"></section>
        <section className="min-h-screen" id="experience"></section>
      </main>
    </div>
  );
}
