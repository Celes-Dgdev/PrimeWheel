import { Link } from "react-router-dom";
import "./Inicio.css";


function Inicio() {
    return (
        <main className="main">
            <header className="header">
                <h1>Prime Wheel</h1>
                <p>Sistema de consulta</p>
            </header>

            <section className="section">

                <div className="catalogo-container">
                    <h2>Catálogo de modelos</h2>
                    <Link to="/catalogo">
                        <button>Ingresar</button>
                    </Link>
                </div>

                <div className="defectos-container">
                    <h2>Catálogo de defectos</h2>
                    <Link to="/defectos">
                        <button>Ingresar</button>
                    </Link>
                </div>
                 
                <div className="defectos-container">
                    <h2>Administrar modelos</h2>
                    <Link to="/administracion">
                        <button>Ingresar</button>
                    </Link>
                </div>

            </section>
        </main>
    );
}

export default Inicio;