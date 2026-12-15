import Button from "react-bootstrap/Button";

// Botón para reiniciar la partida; al hacer clic avisa al padre con resetClick
export default function Reset(props) {
  return (
    <Button variant="success" onClick={props.resetClick}>
      Reset
    </Button>
  );
}
