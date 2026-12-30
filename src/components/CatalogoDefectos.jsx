

import { obtenerDatos } from "../services/DefectosServices"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "./CatalogoDefectos.css"
const imagenes = import.meta.glob(
    "../assets/defectos/*",
{
eager: true,
query: "?url",
import: "default"
}
)

function CatalogoDefectos(){


const [defectos, setDefectos] = useState([]);
const [busqueda, setBusqueda]= useState("");
const [defectosEncontrados, setDefectosEncontrados] = useState([]);

useEffect(() => {
    const defectos = obtenerDatos();

    setDefectos(defectos);
    setDefectosEncontrados(defectos);
}, []);

function buscarDefecto(texto){
    const nuevaLista = defectos.filter((defecto)=>
        defecto.descripcion.toLowerCase().includes(texto.toLowerCase()) ||
    defecto.codigo.toLowerCase().includes(texto.toLowerCase())
    );

    setDefectosEncontrados(nuevaLista);
}

    return(
        <main>
<section>
    <div>
        <h1>Catalogo de Defectos</h1>

<Link to="/">
<button>regresar al inicio</button></Link>

        <input type="text"
        placeholder="busca por nombre del defecto o codigo"
        value={busqueda}onChange={(e)=>{
    setBusqueda(e.target.value);
    buscarDefecto(e.target.value);
}}
         />

<div className="catalogo-grid">
  {defectosEncontrados.map((defecto) => {

    const rutaImagen = imagenes[`../assets/defectos/${defecto.imagen.toLowerCase()}`];
    
console.log(Object.keys(imagenes));

    return (
      <div className="rin-card" key={defecto.id}>
        <h3>Code: {defecto.codigo}</h3>

        <div className="rin-image">
          <img
            src={rutaImagen}
            alt={defecto.descripcion}
          />
        </div>

        <p>
          <strong>{defecto.descripcion}</strong>
        </p>
      </div>
    );
  })}
</div>
</div>
</section>
        </main>
    )
}
export default CatalogoDefectos;