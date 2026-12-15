import Square from "./Square";

// Tablero: recorre el array de arrays con dos map (filas y columnas) y pinta las casillas
export default function Board(props) {
  const rows = props.values.map((row, rowIndex) => {
    // Segundo recorrido: las casillas de cada fila
    const squares = row.map((value, columnIndex) => (
      <Square
        key={rowIndex + "-" + columnIndex} // key única para quitar el Warning
        value={value}
        rowIndex={rowIndex}
        columnIndex={columnIndex}
        boardClick={props.appClick}
      />
    ));
    return <div key={"row" + rowIndex}>{squares}</div>;
  });

  return <div>{rows}</div>;
}
