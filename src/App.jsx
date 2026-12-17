import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Grade from './components/Grade.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import WhatsApp from './components/WhatsApp.jsx'
import Education from './components/Education.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Grade />
        <About />
        <Education />
        <Services />
        <Contact />
      </main>
      <WhatsApp />
    </>
  )
}
