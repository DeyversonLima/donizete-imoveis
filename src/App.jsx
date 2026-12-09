import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import MainLayout from './components/layout/MainLayout';
import ScrollToTop from './components/shared/ScrollToTop';

import Home from './pages/Home';
import Imoveis from './pages/Imoveis';
import PropertyDetail from './pages/PropertyDetail';
import Sobre from './pages/Sobre';
import Contato from './pages/Contato';
import Servicos from './pages/Servicos';
import Equipe from './pages/Equipe';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Favoritos from './pages/Favoritos';
import PoliticaPrivacidade from './pages/PoliticaPrivacidade';
import Termos from './pages/Termos';

import PageNotFound from './lib/PageNotFound';

function App() {
  return (
    <Router>

      {/* RESPONSÁVEL POR SUBIR AO TOPO */}
      <ScrollToTop />

      <Routes>

        <Route element={<MainLayout />}>

          {/* Páginas principais */}
          <Route path="/" element={<Home />} />
          <Route path="/imoveis" element={<Imoveis />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="/favoritos" element={<Favoritos />} />

          {/* Blog */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />

          {/* Imóveis */}
          <Route path="/imovel/:id" element={<PropertyDetail />} />

          {/* Legais */}
          <Route
            path="/politica-privacidade"
            element={<PoliticaPrivacidade />}
          />

          <Route
            path="/termos"
            element={<Termos />}
          />

          {/* 404 */}
          <Route path="*" element={<PageNotFound />} />

        </Route>

      </Routes>

    </Router>
  );
}

export default App;