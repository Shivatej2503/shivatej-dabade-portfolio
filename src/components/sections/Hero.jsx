import { motion } from "framer-motion"

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 text-center relative overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Shivatej Dabade
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl text-gray-400 dark:text-gray-300 leading-relaxed">
          I build scalable MERN stack applications used by 500+ real users,
          optimize APIs for 40% faster performance,
          and deliver production-ready full-stack systems.
        </p>

        {/* Stats */}
        <div className="mt-8 flex justify-center gap-6 text-sm md:text-base text-gray-500">
          <span>🚀 500+ Users</span>
          <span>⚡ 40% Performance Boost</span>
          <span>🛠 5+ Projects</span>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">

          {/* Premium Glowing View Projects */}
          <a
            href="#projects"
            className="relative inline-flex items-center justify-center font-semibold text-white rounded-full overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80 blur-md group-hover:opacity-100 transition duration-500"></span>

            <span className="relative bg-black dark:bg-gray-900 px-8 py-3 rounded-full border border-transparent group-hover:border-white transition duration-300">
              View Projects
            </span>
          </a>

          {/* Premium Glowing Resume Button */}
          <a
            href="/Shivatej_Dabade_Resume.pdf"
            download
            className="relative inline-flex items-center justify-center font-semibold text-white rounded-full overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-80 blur-md group-hover:opacity-100 transition duration-500"></span>

            <span className="relative bg-black dark:bg-gray-900 px-8 py-3 rounded-full border border-transparent group-hover:border-white transition duration-300">
              Download Resume
            </span>
          </a>

        </div>

      </motion.div>
    </section>
  )
}

export default Hero
