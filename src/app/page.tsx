import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { About, Articles, ClosingCards, Expertise, GettingStarted, Paths, Products, Questions, WorkStrip } from "@/components/home/HomeSections";
import { StorySlider } from "@/components/site/StorySlider";

export const metadata: Metadata = pageMetadata("/", "Business Management Software for Growing Businesses", "Explore Melorite business software for CRM, real estate, clinics, agencies, ecommerce and AI calling. Find your product and book a demo.");

export default function HomePage() {
  return (
    <div data-original-design>
      <Hero />
      <About />
      <WorkStrip />
      <Products />
      <Expertise />
      <GettingStarted />
      <Paths />
      <StorySlider />
      <Articles />
      <ClosingCards />
      <Questions />
    </div>
  );
}
