"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="not-found" role="alert">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1>This page could not be shown.</h1>
        <p>Please try again. No form message content is included in this error.</p>
        <div className="actions"><button type="button" className="button-link" onClick={reset}>Try again</button></div>
      </div>
    </section>
  );
}
