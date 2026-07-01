import { Router, Routes } from "react-router-dom"
import { Home } from "./pages/Home"

function App() {


  return (
    <>
      <Routes>
        <Router path="/" element={<Home />}></Router>
      </Routes>
    </>
  )
}

export default App
