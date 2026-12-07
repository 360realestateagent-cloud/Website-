import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FeaturedProperties } from "@/components/site/FeaturedProperties";
import { Categories, WhyChooseUs } from "@/components/site/Categories";
import { Locations, Agents } from "@/components/site/Locations";
import { Blog, Newsletter } from "@/components/site/Testimonials";
import { HappyCustomers } from "@/components/site/HappyCustomers";
import { Footer, FloatingActions } from "@/components/site/Footer";
import { NewProjectsSection } from "@/components/site/NewProjectsSection";

const title = "360 Real Estate Agents Sri Lanka | Luxury Property Marketplace";
const description =
  "Buy, rent or invest in verified luxury homes, land, villas and commercial property across Colombo, Galle, Kandy, Ja-Ela and Negombo with 360 Real Estate Agents Sri Lanka.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: "360 Real Estate Agents Sri Lanka",
          email: "360realestateagent@gmail.com",
          telephone: "+94722222300",
          address: {
            "@type": "PostalAddress",
            streetAddress: "3/26, 2nd Lane, Araliya Garden, Kanuwana",
            addressLocality: "Ja-Ela",
            addressCountry: "LK",
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-dvh bg-background">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedProperties />
        <NewProjectsSection />
        <WhyChooseUs />
        <Locations />
        <Agents />
        <HappyCustomers />
        <Blog />
        <Newsletter />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
