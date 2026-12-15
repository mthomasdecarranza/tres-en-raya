import Card from "react-bootstrap/Card";

// Cabecera que indica a quién le toca (componente de presentación: solo recibe props)
export default function Header(props) {
  return (
    <Card className="myheader" style={{ width: "18rem", margin: "auto auto 10px auto" }}>
      <Card.Body>
        <Card.Title>Turn of {props.turn}</Card.Title>
      </Card.Body>
    </Card>
  );
}
