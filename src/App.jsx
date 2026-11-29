import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import WhyVisitUs from './components/WhyVisitUs'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Hero />
        <About />
        <Menu />
        <WhyVisitUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
