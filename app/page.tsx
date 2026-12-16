import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Paramount Life Group | Life Insurance Agency: Final Expense, Mortgage Protection, IUL, Term, Whole Life, Annuities",
  description:
    "Paramount Life Group is a life insurance agency helping families with final expense, mortgage protection, indexed universal life (IUL), term life, whole life, and annuities. Licensed agents and a simple three step process.",
  alternates: {
    canonical: "https://paramountlifegroup.com",
  },
  openGraph: {
    title: "Paramount Life Group | Life Insurance Agency",
    description:
      "Final expense, mortgage protection, IUL, term life, whole life, and annuities. Licensed agents and a simple three step process.",
    url: "https://paramountlifegroup.com",
    siteName: "Paramount Life Group",
    type: "website",
  },
};

const CALENDLY_URL = "https://calendly.com/hurshmehta2/30min";

const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Careers", href: "/join" },
];

const PRODUCTS = [
  {
    name: "Final Expense",
    tagline: "Cover funeral and final costs",
    text: "A smaller whole life policy designed to pay for a funeral, burial or cremation, and leftover bills, so your family is not paying out of pocket at the hardest moment. It is popular with seniors, applications are usually simple, and many plans need no medical exam.",
  },
  {
    name: "Mortgage Protection",
    tagline: "Help your family keep the home",
    text: "Coverage designed around your home loan. If you pass away during the term, the benefit can pay off or pay down the mortgage, so the people you love can stay in the home instead of scrambling to cover the payment.",
  },
  {
    name: "Indexed Universal Life (IUL)",
    tagline: "Lifelong coverage with cash value",
    text: "Permanent life insurance with a cash value component. Cash value growth is credited based on a market index, with a floor that limits losses in down years and a cap that limits gains in up years. Premiums are flexible, and the coverage can last your whole life.",
  },
  {
    name: "Term Life",
    tagline: "Big protection for a set period",
    text: "Straightforward coverage for a set number of years, such as 10, 20, or 30. Term life is often the most affordable way to protect your income, your mortgage, and young kids during the years your family depends on you most.",
  },
  {
    name: "Whole Life",
    tagline: "Coverage that never expires",
    text: "Permanent coverage that lasts your entire life, with premiums that stay the same and cash value that builds over time. A fit for people who want lifelong protection, predictable costs, and coverage that is built to last for life.",
  },
  {
    name: "Annuities",
    tagline: "Turn savings into income",
    text: "A contract with an insurance company that turns savings into a stream of income, often used in retirement. Depending on the contract, income can start right away or years later, and payments can be set up to last for a period of years or for life.",
  },
];

const STEPS = [
  {
    title: "Talk",
    text: "Book a call and talk with a licensed agent about your family, your budget, and what you want the money to do.",
  },
  {
    title: "Compare options",
    text: "Your agent walks you through the plan types that fit your situation, in plain language, with the costs and tradeoffs up front.",
  },
  {
    title: "Get covered",
    text: "Apply for the plan you choose. Many plans need no medical exam, and your agent handles the paperwork with you from start to finish.",
  },
];

const WHY_US = [
  {
    title: "Licensed agents",
    text: "Every recommendation comes from a licensed insurance agent who can explain exactly what a policy does and does not do.",
  },
  {
    title: "Options, not one pitch",
    text: "We work across final expense, mortgage protection, IUL, term, whole life, and annuities, so the conversation starts with your needs, not a single product.",
  },
  {
    title: "Plain language",
    text: "No jargon and no pressure. You will understand what you are buying, what it costs, and why it fits before you decide anything.",
  },
  {
    title: "Simple process",
    text: "Three steps: talk, compare options, get covered. Most of it happens over the phone, on your schedule.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-neutral-600">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper font-sans text-neutral-900">
      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <a href="#top" className="font-display text-xl font-bold text-neutral-900">
            Paramount Life Group
          </a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-dark"
          >
            Book a Call
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-5 pb-16 pt-14 text-center sm:pt-20">
          <p className="inline-block rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm font-medium text-neutral-700">
            Paramount Life Group
          </p>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
            Life insurance that protects what matters most.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
            Paramount Life Group is a life insurance agency. We help families
            cover final expenses, protect the mortgage, and build lifelong
            coverage with plans that fit real budgets, explained in plain
            language by licensed agents.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#products"
              className="rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white transition hover:bg-accent-dark"
            >
              Explore coverage
            </a>
            <a
              href="/join"
              className="rounded-full border border-neutral-300 bg-white px-8 py-4 text-lg font-semibold text-neutral-900 transition hover:border-neutral-500"
            >
              Join our team
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {["Licensed agents", "Many plans need no medical exam", "Coverage for every stage of life"].map(
              (chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm text-neutral-600"
                >
                  {chip}
                </li>
              )
            )}
          </ul>
        </section>

        {/* Products */}
        <section id="products" className="scroll-mt-24 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-5">
            <SectionHeading
              eyebrow="Products"
              title="What we offer."
              intro="Six kinds of coverage, each built for a different job. Your agent helps you figure out which one fits your family."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <article
                  key={product.name}
                  className="rounded-2xl border border-neutral-200 bg-paper p-6"
                >
                  <h3 className="font-display text-xl font-bold text-neutral-900">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-accent">
                    {product.tagline}
                  </p>
                  <p className="mt-3 leading-relaxed text-neutral-600">
                    {product.text}
                  </p>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-neutral-500">
              Product descriptions are general information only. Availability,
              features, and costs vary by state, age, health, and the plan you
              choose. Your agent will go over the specifics of any plan before
              you apply.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
          <SectionHeading
            eyebrow="How it works"
            title="Covered in three steps."
            intro="No paperwork maze and no pressure. Just a clear process from first call to covered."
          />
          <ol className="grid gap-4 sm:grid-cols-3">
            {STEPS.map((step, idx) => (
              <li
                key={step.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <p className="font-display text-2xl font-bold text-neutral-900">
                  <span className="mr-2 text-accent">{idx + 1}.</span>
                  {step.title}
                </p>
                <p className="mt-2 leading-relaxed text-neutral-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* About / why us */}
        <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-5">
            <SectionHeading
              eyebrow="About us"
              title="Why families work with us."
              intro="Paramount Life Group was founded by Hursh Mehta, a licensed California life and health insurance broker, on a simple idea: coverage is easier to choose when someone explains it honestly."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {WHY_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-paper p-6"
                >
                  <h3 className="font-display text-lg font-bold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-neutral-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Careers teaser */}
        <section className="bg-accent-dark py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
              Careers
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Want to sell life insurance with us?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-accent-light">
              We are building a sales team at Paramount Life Group. No
              experience needed. We cover your $200 pre-licensing course,
              provide your leads, and mentor you 1-on-1. The work is 100%
              remote.
            </p>
            <a
              href="/join"
              className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-lg font-semibold text-accent-dark transition hover:bg-accent-light"
            >
              Join the team
            </a>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-16 text-center sm:py-20">
          <h2 className="font-display text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
            Talk to an agent.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-neutral-600">
            Book a call and a licensed agent will walk you through your
            options and answer your questions. No obligation and no pressure.
          </p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white transition hover:bg-accent-dark"
          >
            Book a Call
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-10">
          <p className="font-display text-lg font-bold text-neutral-900">
            Paramount Life Group
          </p>
          <p className="mt-1">
            <a
              href="https://paramountlifegroup.com"
              className="text-accent hover:underline"
            >
              paramountlifegroup.com
            </a>
          </p>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-neutral-500">
            Paramount Life Group is an independent insurance agency. The
            information on this site is general educational information about
            types of insurance products and is not financial, tax, or legal
            advice. Coverage is subject to application, underwriting, and the
            terms of the policy issued. Product availability and features vary
            by state.
          </p>
          <p className="mt-4 text-sm text-neutral-400">
            Copyright 2026 Paramount Life Group
          </p>
        </div>
      </footer>
    </div>
  );
}
