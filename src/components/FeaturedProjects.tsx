import { getFeaturedProjects } from "@/types/project";

export default async function FeaturedProjects() {
  const featuredProjects = await getFeaturedProjects();
  return (
    <section className="mt-8 min-h-screen" id="featured-projects">
      <h2 className="text-3xl">Projects</h2>
      <ul>
        {featuredProjects.map((p) => (
          <li key={p.slug}>
            <h3>{p.title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
