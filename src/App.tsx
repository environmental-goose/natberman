import { lazy, Suspense, useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CustomCursor from "./components/cursor/CustomCursor";
import ScrollToTop from "./components/layout/ScrollToTop";

// The home page loads up front; every other page is its own file, fetched when first needed.
const pages = {
  about: () => import("./pages/About"),
  design: () => import("./pages/Design"),
  photo: () => import("./pages/Photo"),
  art: () => import("./pages/Art"),
  contact: () => import("./pages/Contact"),
  blog: () => import("./pages/Blog"),
  notFound: () => import("./pages/NotFound"),
};
const About = lazy(pages.about);
const Design = lazy(pages.design);
const Photo = lazy(pages.photo);
const Art = lazy(pages.art);
const Contact = lazy(pages.contact);
const Blog = lazy(pages.blog);
const NotFound = lazy(pages.notFound);

/** Once the first page is up and the browser is idle, fetch the other pages so clicking through stays instant. */
function usePrefetchPages() {
  useEffect(() => {
    const prefetch = () => Object.values(pages).forEach((load) => load());
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 1500);
    return () => clearTimeout(id);
  }, []);
}

const App = () => {
  usePrefetchPages();
  return (
    <>
      <CustomCursor />
      <HashRouter>
        <ScrollToTop />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/design" element={<Design />} />
            <Route path="/photo" element={<Photo />} />
            <Route path="/art" element={<Art />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </>
  );
};

export default App;
