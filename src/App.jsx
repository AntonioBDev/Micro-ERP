import "./App.css";

function App() {
  return (
    <>
      <div className="header">
        <h2>Inventario</h2>
      </div>
      <nav></nav>
      <div className="body">
        <div className="aside"></div>
        <div className="mian">
          <section>
            <table>
              <caption>Lista de productos</caption>
              <thead>
                <tr>
                  <th scope="col">Producto</th>
                  <th scope="col">Nombre</th>
                  <th scope="col">Precio</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cuaderno</td>
                  <td>$45 MXN</td>
                </tr>
                <tr>
                  <td>Bolígrafo</td>
                  <td>$15 MXN</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
