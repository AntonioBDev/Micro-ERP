import React from "react";

export default function tabla() {
  return (
    <div>
      <table>
        <caption>Lista de productos</caption>
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col">Nombre</th>
            <th scope="col">Categoria</th>
            <th scope="col">Precio</th>
            <th scope="col">existencia</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <img
                className="imgProducto"
                src="././public/enfriador.jpg"
                alt=""
              />
            </td>
            <td>Enfriador</td>
            <td>Limpieza</td>
            <td>$45 MXN</td>
            <td>5</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
