import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { NavBar, HeroSection, Footer } from './components/Layout'
import ArticleSection from './components/ArticleSection'
import ViewPost, { NotFound } from './components/ViewPost'

function LandingPage() {
  return (
    <>
      <HeroSection />
      <ArticleSection />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#f9f8f6] text-[#26231e]">
        <NavBar />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/post/:postId" element={<ViewPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
