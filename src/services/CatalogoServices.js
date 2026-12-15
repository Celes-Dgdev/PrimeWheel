import datosPagina1 from "../data/catalogoPagina1.json"
import datosPagina2 from "../data/catalogoPagina2.json"
import datosPagina3 from "../data/catalogoPagina3.json"
import datosPagina4 from "../data/catalogoPagina4.json"
import datosPagina5 from "../data/catalogoPagina5.json"
import datosPagina6 from "../data/catalogoPagina6-9.json"

export const obtenerDatos = () => {
  const datos = [
    ...datosPagina1, 
    ...datosPagina2, 
    ...datosPagina3,
    ...datosPagina4,
    ...datosPagina5,
    ...datosPagina6
  ];

  return datos;
};
