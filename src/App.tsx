import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Services } from './components/Services'

export function App() {
  return (
    <div className="min-h-screen bg-[#0B0D10] text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
