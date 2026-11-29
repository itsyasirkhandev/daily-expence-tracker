import { Guestbook } from "@/components/guestbook";
import { site } from "@/lib/site";
import { serializeJsonForHtml } from "@/lib/json-ld";

const stack = [
  [
    "vinext",
    "vinext runs the Next.js App Router API on Vite. Cloudflare Workers serves the built app.",
  ],
  [
    "shadcn/ui and Tailwind CSS",
    "The interface uses shadcn/ui components and Tailwind CSS 4 for layout and styling.",
  ],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: site.title,
  description: site.description,
  codeRepository: site.repository,
  license: "https://www.apache.org/licenses/LICENSE-2.0",
  programmingLanguage: "TypeScript",
  keywords: site.keywords.join(", "),
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-10 px-6 py-12">
      <script
        type="application/ld+json"
        // Escape HTML-significant characters even if metadata later becomes user-controlled.
        dangerouslySetInnerHTML={{ __html: serializeJsonForHtml(jsonLd) }}
      />
      <header className="flex flex-col gap-4">
        <p className="text-sm font-semibold tracking-wide text-orange-600 uppercase">
          Open-source vinext app
        </p>
        <h1>
          <img
            src="/brand/rozana-expence-logo.svg"
            alt="Rozana Expence"
            width={1180}
            height={228}
            className="h-auto w-full max-w-[29rem]"
          />
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{site.description}</p>
        <p>
          <a className="font-medium underline underline-offset-4" href={site.repository}>
            View the source on GitHub
          </a>
        </p>
      </header>

      <section aria-labelledby="demo-heading" className="flex flex-col gap-4">
        <h2 id="demo-heading" className="text-2xl font-semibold">
          Guestbook demo
        </h2>
        <Guestbook />
      </section>

      <section aria-labelledby="stack-heading" className="flex flex-col gap-4">
        <h2 id="stack-heading" className="text-2xl font-semibold">
          What this app uses
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {stack.map(([name, detail]) => (
            <div key={name} className="rounded-lg border p-4">
              <dt className="font-medium">{name}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
