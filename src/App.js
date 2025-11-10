import { useState } from 'react';

function App() {
  const [number, setNumber] = useState('...');

  function num() {
    return Math.floor(Math.random() * 100);
  }

  function handleChangeNumber(numero) {
    setNumber(numero);
  }

  return (
    <div>
      <h1>Gere um número aleatório de 1 a 100</h1>
      <h2>Seu número é: {number}</h2>
      <button onClick={() => handleChangeNumber(num())}>Gerar</button>
    </div>
  );
}

export default App;
