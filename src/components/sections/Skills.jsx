import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub
} from "react-icons/fa"
import { SiExpress, SiMongodb, SiTailwindcss } from "react-icons/si"

function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "React", icon: <FaReact className="text-cyan-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
    { name: "GitHub", icon: <FaGithub className="text-white" /> }
  ]

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-28">

      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        🛠 Tech Stack
      </h2>

      <div className="flex flex-wrap gap-4">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:scale-105 transition duration-300"
          >
            {skill.icon}
            <span className="text-sm font-medium text-gray-200">
              {skill.name}
            </span>
          </div>
        ))}

      </div>

    </section>
  )
}

export default Skills
