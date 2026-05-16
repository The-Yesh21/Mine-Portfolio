import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Cursor } from "@/components/Cursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Yeshwanth V — Full-Stack Developer, AI/ML Engineer · Portfolio" },
      {
        name: "description",
        content:
          "Yeshwanth V — CS Engineering student in Bengaluru building at the intersection of software intelligence, AI/ML, and embedded systems. Portfolio of full-stack, AI, and hardware projects.",
      },
      { property: "og:title", content: "Yeshwanth V — Engineer at the intersection of Software & Hardware" },
      { property: "og:description", content: "Full-Stack · AI/ML · Embedded Systems · Visionary Builder" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}
