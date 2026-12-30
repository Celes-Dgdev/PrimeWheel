


import BordeRotating from "./luz-borde/BordeRotating"
import { useState, useEffect } from "react"
import {obtenerDatos} from "../services/CatalogoServices"
import{ Link } from "react-router-dom"
import "./Catalogo.css";
const imagenes = import.meta.glob(
    "../assets/imagenes*/*.jpg",
   
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);
function obtenerImagen(nombreImagen) {
    const ruta = Object.keys(imagenes).find((ruta) =>
        ruta.endsWith(`/${nombreImagen}`)
    );
    return ruta ? imagenes[ruta] : "";
}


function Catalogo(){
 
    const [rines, setRines] = useState([])
    const [busqueda,setBusqueda] = useState("");
    const [rinesFiltrados, setRinesFiltrados] = useState([]);
useEffect(() => {

  const datos = obtenerDatos();

  setRines(datos);
  setRinesFiltrados(datos);
}, []);

function buscarRines(texto) {
  const nuevaLista = rines.filter((rin) =>
    String(rin.modelo).toLowerCase().includes(texto.toLowerCase()) ||
    String(rin.texto_original).toLowerCase().includes(texto.toLowerCase())
  );

  setRinesFiltrados(nuevaLista);
}



    return(
<main>
    <section className="catalogo">
        <h1>Catalogo de Rines</h1>

<Link to="/" >
<button className="volver-button">Volver al inicio</button>
</Link>

<BordeRotating>

    <input type="text"
placeholder="Busca por Modelo o Marca" 
name="buscador"
value={busqueda}
onChange={(e) =>{
    setBusqueda(e.target.value);
    buscarRines(e.target.value); 
}}
/>
</BordeRotating>


<div className="catalogo-grid">
    {rinesFiltrados.map((rin)=>(
        
    <div className="rin-card" key={rin.id}> 
    <h3>Modelo: {rin.modelo}</h3>
        <div className="rin-image">
    <img
        src={obtenerImagen(rin.imagen)}
        alt={`Rin modelo ${rin.modelo}`}
        
    />
    
</div>

        <p><strong>{rin.medida}</strong></p>
        <p>{rin.texto_original}</p>
        
    </div>
    
))}
</div>


</section>
</main>
    )
}
export default Catalogo