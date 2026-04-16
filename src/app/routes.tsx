import React from "react";
import { RouteObject } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Layout } from "@/src/shared/components";

// Lazy load page components for better code splitting
const Home = lazy(() =>
  import("@/src/features/home/pages/HomePage").then((m) => ({
    default: m.HomePage,
  })),
);
const Services = lazy(() =>
  import("@/src/features/services/pages/ServicesPage").then((m) => ({
    default: m.ServicesPage,
  })),
);
const Gallery = lazy(() =>
  import("@/src/features/gallery/pages/GalleryPage").then((m) => ({
    default: m.GalleryPage,
  })),
);
const Support = lazy(() =>
  import("@/src/features/support/pages/SupportPage").then((m) => ({
    default: m.SupportPage,
  })),
);
const Contact = lazy(() =>
  import("@/src/features/contact/pages/ContactPage").then((m) => ({
    default: m.ContactPage,
  })),
);
const NotFound = lazy(() =>
  import("@/src/shared/pages/NotFoundPage").then((m) => ({
    default: m.NotFoundPage,
  })),
);

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/services",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Services />
          </Suspense>
        ),
      },
      {
        path: "/gallery",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Gallery />
          </Suspense>
        ),
      },
      {
        path: "/support",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Support />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<PageLoader />}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
];
