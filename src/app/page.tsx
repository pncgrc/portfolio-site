import About from "@/components/About";
import Experience from "@/components/Experience";
import FeaturedProjects from "@/components/FeaturedProjects";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl p-6 md:px-12 lg:flex lg:gap-6">
      <Sidebar />
      <div className="flex flex-col gap-16 lg:w-2/3">
        <main className="flex flex-col gap-16">
          <About />
          <FeaturedProjects />
          <Experience />
        </main>
        <Footer />
      </div>
    </div>
  );
}
