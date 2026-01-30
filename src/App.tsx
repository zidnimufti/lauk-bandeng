import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import DocsPage from "@/pages/docs";
import HasilPrediksiPage from "@/pages/hasil-prediksi";
import BlogPage from "@/pages/blog";
import AboutPage from "@/pages/about";
import PrediksiPage from "@/pages/prediksi";
function App() {
  return (
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<DocsPage />} path="/docs" />
      <Route element={<BlogPage />} path="/blog" />
      <Route element={<AboutPage />} path="/about" />
      <Route element={<PrediksiPage />} path="/prediksi-ikan" />
      <Route element={<HasilPrediksiPage />} path="/hasil-prediksi" />
    </Routes>
  );
}

export default App;
