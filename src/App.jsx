import { NavBar, HeroSection, Footer } from './components/Layout'
import ArticleSection from './components/ArticleSection'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f9f8f6]">

      <NavBar />

      <main className="flex-1">
        <HeroSection />
        <ArticleSection />
      </main>

      <Footer />

    </div>
  )
}

export default App