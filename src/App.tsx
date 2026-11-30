import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar/Navbar"
import Footer from "./components/Footer/Footer"
import ScrollToTop from "./components/ScrollToTop/ScrollToTop"

import Home from "./pages/Home"
import NotFound from "./pages/NotFound"

// Halaman yang memuat peta (Leaflet) dimuat hanya saat dibuka, supaya Home tetap ringan.
const Explore = lazy(() => import("./pages/Explore"))
const DestinationDetail = lazy(() => import("./pages/DestinationDetail"))

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-[60vh] px-6 py-20 text-center text-muted" role="status">
            Memuat halaman...
          </div>
        }
      >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route
          path="/destination/:slug"
          element={<DestinationDetail />}
        />
        {/* Alias to support plural URL like in tutorial */}
        <Route
          path="/destinations/:slug"
          element={<DestinationDetail />}
        />
        {/* 404 fallback route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}

export default App