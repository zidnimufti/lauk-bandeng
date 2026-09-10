import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import HasilPrediksiPage from "@/pages/hasil-prediksi";
import BlogPage from "@/pages/blog";
import AboutPage from "@/pages/about";
import PrediksiPage from "@/pages/prediksi";
import Penggunaan from "@/pages/blog";
function App() {
  return (
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<Penggunaan />} path="/penggunaan" />
      <Route element={<BlogPage />} path="/blog" />
      <Route element={<AboutPage />} path="/about" />
      <Route element={<PrediksiPage />} path="/prediksi-ikan" />
      <Route element={<HasilPrediksiPage />} path="/hasil-prediksi" />
    </Routes>
  );
}

export default App;
