import { cacheLife } from "next/cache";

export default async function Copyright() {
  "use cache";
  cacheLife("max");
  return (
    <span className="text-center text-muted">
      &copy; {await new Date().getFullYear()}
    </span>
  );
}
