import {Link} from "react-router-dom"


function Administracion() {
    return (
<main className="main">

<header className="header">
<h1>Administracion</h1>
        <p>Gestion de modelos y defectos</p>

</header>

<section className="section">
<div className="defectos-container">
    <h2>Administrar modelos</h2>
    <p>Agregar fotografias y modificar informacion</p>
    <Link to="/catalogo"> <button>Ingresar</button>
    </Link>
   
</div>
 <div className="defectos-container">
                    <h2>Administrar defectos</h2>
                    <p>Agregar defectos y fotografías.</p>
                    <Link to="/defectos">    
                    <button>Ingresar</button>
                    </Link>
                </div>
</section>

<Link to="/">
<button>Regresar al inicio</button>
</Link>

</main>


    )
}
export default Administracion