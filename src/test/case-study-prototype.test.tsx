import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// The prototype links Xi Ai supplied for each project, verified at the end of
// 04 / Final Experience on the page a recruiter actually reads.
const PROTOTYPES = [
  {
    path: "/work/betweenspaces",
    href: "https://chest-binary-77067706.figma.site",
  },
  { path: "/work/kitchin", href: "https://patent-nebula-40362362.figma.site" },
] as const;

describe("Case study prototype links", () => {
  it.each(PROTOTYPES)("links to the prototype on $path", async ({ path, href }) => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: [path] }),
    });
    await router.load();
    render(<RouterProvider router={router} />);

    const link = await screen.findByRole("link", { name: /Explore interactive prototype/i });

    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
  });
});
