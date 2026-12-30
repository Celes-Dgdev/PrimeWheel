
y
import {useref, useState} from "react";

function AdministrarModelos() {

const videoRef = useRef(null)

    return (
        <main className="main">
<header className="header">
    <h1>Administrar modelos</h1>
    <p>Gestión del catálogo de rines</p>
</header>
<section className="section">

    <h2>Modelos registrados</h2>
<button>Subir fotografía</button>

<button>Tomar fotografía</button>

<input
type="file"
accept="image/*"/>

</section>
        </main>
    )
}

export default AdministrarModelos;