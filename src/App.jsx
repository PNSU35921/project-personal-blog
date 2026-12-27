import { lazy, Suspense } from 'react'
import { accounts, Session } from './account/mock'
import { Navigate } from 'react-router-dom'
import { useState } from 'react'
import Auth from './account/Auth'
import { Toaster } from 'sonner'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { NavBar, HeroSection, Footer } from './components/Layout'
import ArticleSection from './components/ArticleSection'
import ViewPost, { NotFound } from './components/ViewPost'

const Member = lazy(() => import('./account/Member'))
function LandingPage() {
  return (
    <>
      <HeroSection />
      <ArticleSection />
    </>
  )
}

export default function App() {
  const [user, setUser] = useState(null)
  function save(next) {
    accounts[accounts.indexOf(user)] = next
    setUser(next)
  }
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#f9f8f6] text-[#26231e]">
        <Toaster position="bottom-right" />
        <NavBar user={user} logout={() => setUser(null)} />
        <main className="flex flex-1 flex-col">
          <Session.Provider value={user}>
            <Suspense fallback={<p>Loading...</p>}>
              <Routes>
                <Route
                  path="/member/*"
                  element={
                    user ? (
                      <Member user={user} save={save} />
                    ) : (
                      <Navigate replace to="/login" />
                    )
                  }
                />
                <Route path="/signup" element={<Auth key="signup" signup />} />
                <Route
                  path="/login"
                  element={<Auth key="login" onLogin={setUser} />}
                />
                <Route path="/" element={<LandingPage />} />
                <Route path="/post/:postId" element={<ViewPost />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Session.Provider>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
