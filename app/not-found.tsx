import Link from "next/link";
import { Brand } from "@/components/brand";

export default function NotFound() {
  return (
    <main className="not-found">
      <Brand />
      <p>404</p>
      <h1>Esta página no existe.</h1>
      <Link className="button button--gold" href="/">Volver al inicio</Link>
    </main>
  );
}
