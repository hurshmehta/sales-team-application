import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://paramountlifegroup.com"),
  title:
    "Paramount Life Group | Life Insurance Agency: Final Expense, Mortgage Protection, IUL, Term, Whole Life, Annuities",
  description:
    "Paramount Life Group is a life insurance agency helping families with final expense, mortgage protection, indexed universal life (IUL), term life, whole life, and annuities. Licensed agents, a simple three step process, and many plans that need no medical exam.",
  keywords: [
    "life insurance agency",
    "final expense insurance",
    "mortgage protection insurance",
    "indexed universal life",
    "IUL",
    "term life insurance",
    "whole life insurance",
    "annuities",
    "Paramount Life Group",
    "join a life insurance team",
    "life insurance agent jobs",
  ],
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
  robots: {
    index: true,
    follow: true,
  },
};

// Structured data so AI search and search engines can cite the site:
// the agency as an organization, the careers FAQ, and the site itself.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Paramount Life Group",
      url: "https://paramountlifegroup.com",
      description:
        "Paramount Life Group is a life insurance agency. It helps families with final expense, mortgage protection, indexed universal life (IUL), term life, whole life, and annuities, and it recruits and trains life insurance agents. New agents need no experience. The team covers the $200 pre-licensing course, pays for leads, and mentors agents 1-on-1. 100% remote.",
      founder: {
        "@type": "Person",
        name: "Hursh Mehta",
        jobTitle: "Licensed California life and health insurance broker",
      },
      sameAs: [
        "https://www.instagram.com/hursh.mehta",
        "https://www.tiktok.com/@hursh.mehta",
        "https://www.youtube.com/@hurshmehtawins",
      ],
    },
    {
      "@type": "WebSite",
      name: "Paramount Life Group",
      url: "https://paramountlifegroup.com",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need sales experience?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Most of our agents started with none. You'll learn the products, follow proven scripts and practice with your mentor before you talk to a single client.",
          },
        },
        {
          "@type": "Question",
          name: "What does it cost to get started?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You pay the state fees for your exam, license, and fingerprinting, usually $200–$400 total depending on your state. We cover the $200 pre-licensing course ourselves, and there's no fee to join the team.",
          },
        },
        {
          "@type": "Question",
          name: "Is this salary or commission?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Commission. You're an independent contractor and you earn on every policy you write. There's no ceiling, and your income depends on the work you put in.",
          },
        },
        {
          "@type": "Question",
          name: "Is this an MLM?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. You earn from selling real insurance policies to real clients, with no product to buy or inventory to stock. Agents who choose to build a team can also earn on their team's sales, which is how insurance agencies have always worked.",
          },
        },
        {
          "@type": "Question",
          name: "Can I do this part-time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Plenty of agents start with 10–15 hours a week around school or another job, then go full-time once it's working.",
          },
        },
        {
          "@type": "Question",
          name: "Will I have to call friends and family?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You don't have to. We show you how to work with people who have already asked for coverage, so your conversations start warm.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-paper font-sans text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
