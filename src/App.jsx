import { Routes, Route } from "react-router-dom";

import Inicio from "./pages/inicio";
import Catalogo from "./components/Catalogo";
import CatalogoDefectos from "./components/CatalogoDefectos";
import Administracion from "./pages/Administracion";


function App() {
    return (
        <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/defectos" element={<CatalogoDefectos />} />
            <Route path="/administracion" element={<Administracion />} />
        </Routes>
    );
}

export default App;