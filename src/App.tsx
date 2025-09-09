import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/navbar/Navbar"
import Home from "./pages/home/Home"
import ListarCategorias from "./components/categoria/listacategorias/ListaCategoria"
import FormCategoria from "./components/categoria/formcategoria/FormCategoria"
import DeleteCategoria from "./components/categoria/deletecategoria/DeleteCategoria"
import Footer from "./components/footer/Footer"


function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="min-h-[80vh]">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categorias" element={<ListarCategorias />} />
              <Route path="/cadastrocategoria" element={<FormCategoria />} />
              <Route path="/editarcategoria/:id" element={<FormCategoria />} />
              <Route path="/deletarcategoria/:id" element={<DeleteCategoria />} />
            </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App