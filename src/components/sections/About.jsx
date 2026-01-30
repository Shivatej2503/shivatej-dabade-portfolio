import { motion } from "framer-motion"

function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-28">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold mb-10"
      >
        About Me
      </motion.h2>

      <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">
        I’m a MERN Stack Developer with 1+ year of hands-on experience
        building scalable full-stack applications used by real users.
        I specialize in designing secure RESTful APIs, optimizing database
        queries, and creating responsive frontends that deliver measurable impact.
      </p>

      <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
        <div className="p-6 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-2xl font-bold">500+</h3>
          <p className="text-gray-400 mt-2">Real User Enquiries Managed</p>
        </div>

        <div className="p-6 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-2xl font-bold">40%</h3>
          <p className="text-gray-400 mt-2">API Performance Improvement</p>
        </div>

        <div className="p-6 bg-white/5 rounded-xl border border-white/10">
          <h3 className="text-2xl font-bold">5+</h3>
          <p className="text-gray-400 mt-2">Production Projects</p>
        </div>
      </div>

    </section>
  )
}

export default About
