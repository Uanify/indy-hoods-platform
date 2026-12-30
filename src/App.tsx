import { HashRouter, Route, Routes } from 'react-router-dom';
import { IndyProvider } from './context/IndyContext';
import { Layout } from './components/Layout';
import {
  AboutPage,
  BlogDetailPage,
  BlogPage,
  CatalogPage,
  ContactPage,
  HomePage,
  LegalPage,
  ProjectsPage,
  ServicesPage,
} from './pages/PublicPages';
import { HoodBuilderPage } from './pages/HoodBuilderPage';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  return (
    <HashRouter>
      <IndyProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="hood-builder" element={<HoodBuilderPage />} />
            <Route path="catalog" element={<CatalogPage />} />
            <Route path="shop" element={<CatalogPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogDetailPage />} />
            <Route path="contact-us" element={<ContactPage />} />
            <Route path="privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="terms-of-service" element={<LegalPage type="terms" />} />
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </IndyProvider>
    </HashRouter>
  );
}
