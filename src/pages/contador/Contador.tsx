import { useState } from "react"

function Contador() {
  const [valor, setValor] = useState<number>(0);
  return (
    <div>
      <h2>Componente Contador</h2>
      <p>Contador: {valor}</p>
      <button onClick={()=> setValor(valor + 1)}>Incrementar</button>
    </div>
  )
}

export default Contador