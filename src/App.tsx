import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';

const Home = lazy(() => import('./pages/Home/Home'));
const Services = lazy(() => import('./pages/Services/Services'));
const ServiceDetail = lazy(() => import('./pages/Services/ServiceDetail'));
const SolutionDetail = lazy(() => import('./pages/Solutions/SolutionDetail'));
const Products = lazy(() => import('./pages/Products/Products'));
const ProductDetail = lazy(() => import('./pages/Products/ProductDetail'));
const Research = lazy(() => import('./pages/Research/Research'));
const Careers = lazy(() => import('./pages/Careers/Careers'));
const RoleDetail = lazy(() => import('./pages/Careers/RoleDetail'));
const About = lazy(() => import('./pages/About/About'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const Privacy = lazy(() => import('./pages/Legal/Privacy'));
const Terms = lazy(() => import('./pages/Legal/Terms'));
const Cookies = lazy(() => import('./pages/Legal/Cookies'));
const AdminLogin = lazy(() => import('./pages/Admin/AdminLogin'));
const AdminIndex = lazy(() => import('./pages/Admin/index'));
const OfferLetterGenerator = lazy(() => import('./pages/Admin/OfferLetterGenerator'));
const Glossary = lazy(() => import('./pages/Glossary/Glossary'));
const GlossaryTerm = lazy(() => import('./pages/Glossary/GlossaryTerm'));


function PageLoader() {
  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center">
      <span className="font-label text-neutral-500">Loading...</span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="solutions/:slug" element={<SolutionDetail />} />
            <Route path="products" element={<Products />} />
            <Route path="products/:slug" element={<ProductDetail />} />
            <Route path="research" element={<Research />} />
            <Route path="careers" element={<Careers />} />
            <Route path="careers/:slug" element={<RoleDetail />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="contact/research" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="cookies" element={<Cookies />} />
            <Route path="glossary" element={<Glossary />} />
            <Route path="glossary/:slug" element={<GlossaryTerm />} />
          </Route>
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin" element={<AdminIndex />} />
          <Route path="admin/offer-letter" element={<OfferLetterGenerator />} />
        </Routes>
      </Suspense>
      <SpeedInsights />
      <Analytics />
    </BrowserRouter>
  );
}
