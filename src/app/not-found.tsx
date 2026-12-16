import { ButtonLink } from "@/components/editorial";

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <p className="eyebrow">Page not found</p>
        <h1>This path does not lead where you expected.</h1>
        <p>The page may have moved, or the address may be incomplete.</p>
        <div className="actions"><ButtonLink href="/">Return home</ButtonLink></div>
      </div>
    </section>
  );
}
