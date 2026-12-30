import ParagraphMuted from "@/components/ParagraphMuted";
import { cacheLife } from "next/cache";

export default async function Copyright() {
  "use cache";
  cacheLife("max");
  return (
    <ParagraphMuted className="mt-20 text-center">
      &copy; {new Date().getFullYear()} Ponciano Garcia Garrote
    </ParagraphMuted>
  );
}
