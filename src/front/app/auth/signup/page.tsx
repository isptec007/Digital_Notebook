import { redirect } from "next/navigation";
import { routes } from "@/lib/routes";

/** Encaminha a antiga rota pública para a entrada das contas provisionadas. */
export default function Signup() {
  redirect(routes.login);
}
