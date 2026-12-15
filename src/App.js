import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css"; // estilos de Bootstrap
import Header from "./components/Header";
import Board from "./components/Board";
import Reset from "./components/Reset";

// Constantes de los jugadores
const PLAYER_X = "Player 1 - Xs";
const PLAYER_0 = "Player 2 - Os";

// Estado inicial: tablero vacío de 3x3 (los guiones son casillas sin jugar)
const VALORES_INICIALES = [
  ["-", "-", "-"],
  ["-", "-", "-"],
  ["-", "-", "-"],
];

function App() {
  // Estado de la aplicación: a quién le toca, el tablero y el número de movimientos
  const [turn, setTurn] = useState(PLAYER_X);
  const [values, setValues] = useState(VALORES_INICIALES);
  const [moves, setMoves] = useState(0);

  // Se llama cuando se hace clic en una casilla (el evento sube desde Square hasta aquí)
  const appClick = (rowNumber, columnNumber) => {
    // Copia del tablero: el estado no se modifica directamente
    const valuesCopy = JSON.parse(JSON.stringify(values));
    // Si le toca a las X se escribe X, si no una O
    const newMovement = turn === PLAYER_X ? "X" : "O";
    valuesCopy[rowNumber][columnNumber] = newMovement;

    // Cambiamos el turno, el tablero y sumamos un movimiento
    setTurn(turn === PLAYER_X ? PLAYER_0 : PLAYER_X);
    setValues(valuesCopy);
    setMoves((moves) => moves + 1);
  };

  // Vuelve al estado inicial
  const resetClick = () => {
    setTurn(PLAYER_X);
    setValues(VALORES_INICIALES);
    setMoves(0);
  };

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <Header turn={turn} />
      <Board values={values} appClick={appClick} />
      <h3>Número de movimientos: {moves}</h3>
      <Reset resetClick={resetClick} />
    </div>
  );
}

export default App;
