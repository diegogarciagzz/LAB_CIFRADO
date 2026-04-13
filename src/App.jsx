import { useState } from "react";
import CryptoJS from "crypto-js";
import "./App.css";

function App() {
  const [textoPlano, setTextoPlano] = useState("");
  const [textoCifrado, setTextoCifrado] = useState("");
  const [textoDescifrado, setTextoDescifrado] = useState("");

  const clave = "12345678";

  const cifrar = () => {
    if (!textoPlano.trim()) {
      setTextoCifrado("Escribe un texto primero");
      setTextoDescifrado("");
      return;
    }

    const cifrado = CryptoJS.AES.encrypt(textoPlano, clave).toString();
    setTextoCifrado(cifrado);
    setTextoDescifrado("");
  };

  const descifrar = () => {
    if (!textoCifrado.trim()) {
      setTextoDescifrado("No hay texto cifrado");
      return;
    }

    const bytes = CryptoJS.AES.decrypt(textoCifrado, clave);
    const descifrado = bytes.toString(CryptoJS.enc.Utf8);

    setTextoDescifrado(descifrado || "No se pudo descifrar");
  };

  const limpiar = () => {
    setTextoPlano("");
    setTextoCifrado("");
    setTextoDescifrado("");
  };

  return (
    <main className="page">
      <section className="card">
        <div className="badge">React + CryptoJS</div>

        <h1>Lab 3 · Cipher & Decipher</h1>
        <p className="subtitle">
          Ingresa un texto, cífralo con AES y luego descífralo para recuperar el
          valor original.
        </p>

        <div className="form-group">
          <label htmlFor="textoPlano">Texto plano</label>
          <input
            id="textoPlano"
            type="text"
            value={textoPlano}
            onChange={(e) => setTextoPlano(e.target.value)}
            placeholder="Ej. DIEGO"
          />
        </div>

        <div className="actions">
          <button className="btn btn-primary" onClick={cifrar}>
            Cifrar
          </button>

          <button className="btn btn-secondary" onClick={descifrar}>
            Descifrar
          </button>

          <button className="btn btn-ghost" onClick={limpiar}>
            Limpiar
          </button>
        </div>

        <div className="results">
          <article className="result-box">
            <span className="result-label">Texto cifrado</span>
            <p>{textoCifrado || "Aquí aparecerá el resultado cifrado."}</p>
          </article>

          <article className="result-box">
            <span className="result-label">Texto descifrado</span>
            <p>{textoDescifrado || "Aquí aparecerá el texto original."}</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default App;