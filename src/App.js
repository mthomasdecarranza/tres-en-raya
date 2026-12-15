import { useState, useEffect } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css"; // estilos de Bootstrap
import Header from "./components/Header";
import Board from "./components/Board";
import Reset from "./components/Reset";

// Constantes de los jugadores (tienen que coincidir con el "turn" que devuelve el servidor)
const PLAYER_X = "Player 1"; // juegan las x
const PLAYER_0 = "Player 2"; // juegan los ceros

// Estado inicial: tablero vacío de 3x3 (los guiones son casillas sin jugar)
const VALORES_INICIALES = [
  ["-", "-", "-"],
  ["-", "-", "-"],
  ["-", "-", "-"],
];

// URL de la partida guardada en el servidor (cámbiala por la que te den)
const URL_PARTIDA = "URL_DE_LA_PARTIDA_GUARDADA";

function App() {
  // Estado de la aplicación: a quién le toca, el tablero y el número de movimientos
  const [turn, setTurn] = useState(PLAYER_X);
  const [values, setValues] = useState(VALORES_INICIALES);
  const [moves, setMoves] = useState(0);
  const [loading, setLoading] = useState(true); // empieza cargando

  // Al cargar la aplicación (solo la primera vez) pedimos la partida guardada al servidor
  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch(URL_PARTIDA);
        const myJson = await response.json();
        console.log(myJson);
        setTurn(myJson.turn);
        setValues(myJson.values);
        setMoves(myJson.moves);
      } catch (e) {
        console.log(e); // si falla nos quedamos con la partida vacía
      }
      setLoading(false); // ya ha terminado de cargar
    };
    fetchGame();
  }, []);

  // Se llama cuando se hace clic en una casilla (el evento sube desde Square hasta aquí)
  const appClick = (rowNumber, columnNumber) => {
    // Copia del tablero: el estado no se modifica directamente
    const valuesCopy = JSON.parse(JSON.stringify(values));
    // Si le toca a las x se escribe x, si no un 0
    const newMovement = turn === PLAYER_X ? "x" : "0";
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
      <h2>Tic Tac Toe</h2>
      {loading ? (
        <h1>Loading</h1>
      ) : (
        <div>
          <Header turn={turn} />
          <Board values={values} appClick={appClick} />
          <h3>Número de movimientos: {moves}</h3>
          <Reset resetClick={resetClick} />
        </div>
      )}
    </div>
  );
}

export default App;
