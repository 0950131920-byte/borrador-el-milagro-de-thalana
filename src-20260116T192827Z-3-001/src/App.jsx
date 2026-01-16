import ropa from "./img/thalanaimg.jpeg";
import { useState } from "react";

function App() {
  const [seccion, setSeccion] = useState("inicio");

  return (
    <div className="container">
      <h1>Tienda El Milagro de Thalana</h1>

      <nav className="menu">
        <button onClick={() => setSeccion("inicio")}>Inicio</button>
        <button onClick={() => setSeccion("galeria")}>Galería</button>
        <button onClick={() => setSeccion("carrito")}>Carrito</button>
      </nav>

   {seccion === "inicio" && (
  <div>
    <img src={ropa} alt="Ropa" className="imagen-principal" />

    <section>
      <h2>Sobre nosotros</h2>
      <p>
        Tienda El Milagro es una tienda de ropa dedicada a ofrecer prendas
        modernas, elegantes y de alta calidad para todo tipo de ocasión.
      </p>
    </section>

    <section>
      <h2>Nuestros servicios</h2>
      <p>
        Ofrecemos venta de ropa, nuevas colecciones cada temporada y una
        experiencia de compra sencilla y segura.
      </p>
    </section>
  </div>
)}
)}
      {seccion === "galeria" && (
        <p>Aquí irá la galería de ropa 👗</p>
      )}

      {seccion === "carrito" && (
        <p>Tu carrito está vacío 🛒</p>
      )}
    </div>
  );
}

export default App;