import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import LdJson from './components/LdJson';
import HomePage from './pages/HomePage';
import LeistungenPage from './pages/LeistungenPage';
import VorteilePage from './pages/VorteilePage';
import QualitaetskonzeptPage from './pages/QualitaetskonzeptPage';
import FaqPage from './pages/FaqPage';
import UeberUnsPage from './pages/UeberUnsPage';
import KontaktPage from './pages/KontaktPage';

export default function App() {
  return (
    <Layout>
      <LdJson />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/leistungen" element={<LeistungenPage />} />
        <Route path="/vorteile" element={<VorteilePage />} />
        <Route path="/qualitaetskonzept" element={<QualitaetskonzeptPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/ueber-uns" element={<UeberUnsPage />} />
        <Route path="/kontakt" element={<KontaktPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
