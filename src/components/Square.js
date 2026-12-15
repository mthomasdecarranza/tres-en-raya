// Casilla del tablero
export default function Square(props) {
  // Solo se avisa al padre si la casilla está libre (tiene un guion)
  const squareClick = () => {
    if (props.value === "-") {
      props.boardClick(props.rowIndex, props.columnIndex);
    } else {
      console.log("Casilla ya ocupada");
    }
  };

  const squareStyle = { height: "100px", width: "100px" };

  return (
    <button
      className={props.value === "-" ? "clicable" : "noClicable"}
      style={squareStyle}
      onClick={squareClick}
    >
      {props.value}
    </button>
  );
}
