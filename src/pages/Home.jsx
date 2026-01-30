import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Skills from "../components/sections/Skills"
import Projects from "../components/sections/Projects"
import Contact from "../components/sections/Contact"
import Reveal from "../components/Reveal"

function Home() {
  return (
    <>
      <Hero />

      <Reveal>
        <About />
      </Reveal>

      <Reveal delay={0.1}>
        <Skills />
      </Reveal>

      <Reveal delay={0.2}>
        <Projects />
      </Reveal>

      <Reveal delay={0.3}>
        <Contact />
      </Reveal>
    </>
  )
}

export default Home
