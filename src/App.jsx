import "./App.css";
import Tabla from "./components/Tabla";

function App() {
  return (
    <>
      <div className="header">
        <h2 className="">Inventario</h2>
      </div>
      <nav></nav>
      <div className="body">
        <div className="aside"></div>
        <div className="mian">
          <Tabla />
        </div>
      </div>
    </>
  );
}

export default App;
