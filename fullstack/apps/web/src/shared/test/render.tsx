import { QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, type RenderOptions } from "@testing-library/react";
import { Fragment, type ReactElement } from "react";
import { createQueryClient } from "@/shared/api";

export const renderWithProviders = (
  ui: ReactElement,
  { wrapper: Wrapper = Fragment, ...options }: RenderOptions = {},
) => {
  const router = createRouter({
    routeTree: createRootRoute({ component: () => <Wrapper>{ui}</Wrapper> }),
    history: createMemoryHistory(),
  });
  return render(
    <QueryClientProvider client={createQueryClient({ retry: false })}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
    options,
  );
};
