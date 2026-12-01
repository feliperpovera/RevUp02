import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, type ReactElement } from "react";
import ScrollToTop from "@/components/ScrollToTop";
import { RouteMeta } from "@/components/RouteMeta";
import pages from "@/config/pages.json";
import { type PageKey } from "@/config/i18n";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CookieConsent } from "@/components/CookieConsent";
import { endPrerender, prerendered } from "@/lib/prerendered";

const Index = lazy(() => import("./pages/Index"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const StrategyPage = lazy(() => import("./pages/StrategyPage"));
const PartnersPage = lazy(() => import("./pages/PartnersPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ProcessPage = lazy(() => import("./pages/ProcessPage"));
const TestimonialsPage = lazy(() => import("./pages/TestimonialsPage"));
const OnboardingPage = lazy(() => import("./pages/OnboardingPage"));
const ROASCalculatorPage = lazy(() => import("./pages/ROASCalculatorPage"));
const GraciasPage = lazy(() => import("./pages/GraciasPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const ContentRoute = lazy(() => import("./pages/ContentRoute"));

/** Pages that exist in English (site root) and Spanish (/es/...); each component reads the language from the URL. */
const CORE_PAGES: [PageKey, ReactElement][] = [
  ["home", <Index />],
  ["about", <AboutPage />],
  ["strategy", <StrategyPage />],
  ["partners", <PartnersPage />],
  ["services", <ServicesPage />],
  ["process", <ProcessPage />],
  ["testimonials", <TestimonialsPage />],
  ["roas", <ROASCalculatorPage />],
  ["blog", <BlogPage />],
  ["thanks", <GraciasPage />],
  ["privacy", <LegalPage doc="privacy" />],
  ["cookies", <LegalPage doc="cookies" />],
  ["terms", <LegalPage doc="terms" />],
  ["accessibility", <LegalPage doc="accessibility" />],
];

/** Old URLs that moved; .htaccess also answers these with a 301. */
const REDIRECTS: [string, string][] = [
  ["/thank-you", "/gracias"],
  ["/precios", "/es"],
  ["/pricing", "/"],
  ["/es/precios", "/es"],
  ["/agencia-google-ads", "/es/agencia-google-ads"],
  ["/agencia-seo", "/es/agencia-seo"],
];

const RouteLoadingFallback = () => {
  const { pathname } = useLocation();
  // Keep showing the build-time markup of this route instead of a spinner on first load.
  useEffect(() => endPrerender, []);
  if (prerendered?.html && prerendered.path === pathname) {
    return <div dangerouslySetInnerHTML={{ __html: prerendered.html }} />;
  }
  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent/40 border-t-accent" />
    </div>
  );
};

const App = () => (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Sonner />
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <ScrollToTop />
            <RouteMeta />
            <AnimatedBackground />
            <WhatsAppButton />
            <CookieConsent />
            <div data-route>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                {CORE_PAGES.flatMap(([key, element]) =>
                  (["en", "es"] as const).map((lang) => <Route key={`${key}-${lang}`} path={pages[key][lang]} element={element} />)
                )}
                <Route path="/onboarding" element={<OnboardingPage />} />
                {REDIRECTS.map(([from, to]) => (
                  <Route key={from} path={from} element={<Navigate to={to} replace />} />
                ))}

                {/* Service pages, blog posts and the 404 resolve inside ContentRoute. */}
                <Route path="*" element={<ContentRoute />} />
              </Routes>
            </Suspense>
            </div>
          </BrowserRouter>
    </ThemeProvider>
);

export default App;
