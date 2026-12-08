import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import TechStack from './components/TechStack.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Hero />
      <About />
      <Services />
      <TechStack />
      <Projects />
      <Footer />
    </main>
  )
}

export default App
