import Link from "next/link";
import { BookOpenCheck } from "lucide-react";

/** Identifica a Caderneta na navegação e na página de login. */
export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex w-fit items-center gap-3 rounded-md">
      <span className="grid size-10 place-items-center rounded-[11px] bg-primary text-white">
        <BookOpenCheck className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-[20px] leading-5 font-bold tracking-[-0.055em]">Lukaya</span>
        <span className="mt-1 block text-[12px] text-muted-foreground">Caderneta Digital</span>
      </span>
    </Link>
  );
}
