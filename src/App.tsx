import { Outlet } from "react-router-dom"
import ResponsiveAppBar from "./components/Navbar"

function App() {
  return (
    <>
      <ResponsiveAppBar />
      <Outlet />
    </>
  )
}

export default App
