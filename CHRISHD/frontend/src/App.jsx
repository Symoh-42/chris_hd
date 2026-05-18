import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import MainLayout from "./_MainLayout"
import Products from "./pages/Products"
import Product from "./pages/Product"
import Contact from "./pages/Contact"

const App = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<Product />} />
            </Route>
        </Routes>
    )
}

export default App