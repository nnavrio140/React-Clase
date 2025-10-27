import { useState } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  const handleIncrementar = () => {
    setContador((contadorActual) => contadorActual +1);
    setContador((contadorActual) => contadorActual +1);
  };

  const handleDecrementar = () => {
    setContador(contador - 1);
  };

  const handleResetear = () => {
    setContador(0);
  };

  return (
    <div>
      <h2>Contador</h2>
      <div>{contador}</div>
      <button onClick={handleIncrementar}>++</button>
      <button onClick={handleDecrementar}>--</button>
      <button onClick={handleResetear}>Reset</button>
    </div>
  );
}

export default Contador;
