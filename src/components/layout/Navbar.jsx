import { useContext } from "react"
import { ThemeContext } from "/FULLSTACK/shivatej-portfolio/src/context/ThemeContext"
import { motion } from "framer-motion"

function Navbar() {
  const { theme, setTheme } = useContext(ThemeContext)

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-white/70 dark:bg-black/60 shadow-sm z-50 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          &lt;SD /&gt;
        </h1>

        <div className="flex items-center gap-6">

          <a href="#projects" className="hover:text-indigo-500 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-indigo-500 transition">
            Contact
          </a>

          {/* Premium Toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-14 h-8 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center px-1 transition-colors duration-500"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="w-6 h-6 bg-white dark:bg-yellow-400 rounded-full shadow-md flex items-center justify-center"
              animate={{ x: theme === "dark" ? 24 : 0 }}
            >
              <motion.span
                key={theme}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="text-xs"
              >
                {theme === "dark" ? "🌙" : "☀️"}
              </motion.span>
            </motion.div>
          </button>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
