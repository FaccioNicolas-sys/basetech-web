import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Guarantees } from './components/Guarantees'
import { Hero } from './components/Hero'
import { MobileBottomBar } from './components/MobileBottomBar'
import { Navbar } from './components/Navbar'
import { Services } from './components/Services'
import { WorkModality } from './components/WorkModality'

export function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Guarantees />
        <Services />
        <WorkModality />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  )
}

export default App
