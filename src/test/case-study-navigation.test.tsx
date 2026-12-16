import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

describe("Two-case portfolio navigation", () => {
  it.each([
    { path: "/work/betweenspaces", destination: "/work/kitchin", title: "KitchIN" },
    { path: "/work/kitchin", destination: "/work/betweenspaces", title: "BetweenSpaces" },
  ])("offers only the other project from $path", async ({ path, destination, title }) => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: [path] }),
    });
    await router.load();
    render(<RouterProvider router={router} />);
    const navigation = await screen.findByRole("navigation", { name: "Other case studies" });
    const links = within(navigation).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", destination);
    expect(links[0]).toHaveTextContent(title);
    expect(within(navigation).queryByRole("button")).not.toBeInTheDocument();
  });
});