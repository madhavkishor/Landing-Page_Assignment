import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Capabilities from '../components/Capabilities'
import Highlights from '../components/Highlights'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Capabilities />
      <Highlights />
      <Contact />
      <Footer />
    </main>
  )
}
