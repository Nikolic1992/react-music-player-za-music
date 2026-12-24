import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  Outlet,
} from "@tanstack/react-router";
import Layout from "@/components/Layout";
import ErrorPage from "@/pages/Error";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: lazyRouteComponent(() => import("@/pages/Home")),
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: lazyRouteComponent(() => import("@/pages/Search")),
});

const genreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/genres/$genreId",
  component: lazyRouteComponent(() => import("@/pages/Genre")),
});

const artistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/artists/$artistId",
  component: lazyRouteComponent(() => import("@/pages/Artist")),
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, searchRoute, genreRoute, artistRoute]),
  defaultPreload: "intent",
  defaultErrorComponent: () => <ErrorPage isErrorPage />,
  defaultNotFoundComponent: () => <ErrorPage />,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
