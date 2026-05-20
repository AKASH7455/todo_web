import { useState } from "react"
import { ThemeContext } from "./context/ThemeContext"
import Home from "./components/Home"
import "./App.css"

function App() {

  const [theme, setTheme] = useState("light")

  const toggleTheme = () => {

    if (theme === "light") {
      setTheme("dark")
    }

    else {
      setTheme("light")
    }
  }

  return (

    <ThemeContext.Provider
      value={{ theme, toggleTheme }}
    >

      <div className={theme}>

        <Home />

      </div>

    </ThemeContext.Provider>
  )
}

export default App