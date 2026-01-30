import Navbar from "./components/layout/Navbar"
import Home from "./pages/Home"

function App() {
  return (
    <div className="bg-gradient-to-br from-white to-gray-100 
                    dark:from-black dark:to-gray-900 
                    text-black dark:text-white 
                    transition-all duration-700 min-h-screen">
      <Navbar />
      <Home />
    </div>
  )
}

export default App
