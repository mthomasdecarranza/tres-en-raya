import Card from "react-bootstrap/Card";

// Cabecera: muestra de quién es el turno
function Header(props) {
  return (
    <Card
      className="text-center"
      style={{ width: "18rem", margin: "auto auto 10px auto" }}
    >
      <Card.Body>
        <Card.Title>Cabecera</Card.Title>
        <Card.Text>Turn of {props.turn}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Header;
