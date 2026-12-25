// Localized 404 route boundary delegating locale detection to client view to preserve SSG.
import { NotFoundView } from "@/components/layout/NotFoundView";

export default function LocaleNotFound() {
  return <NotFoundView />;
}
