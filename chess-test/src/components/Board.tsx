
import { Chess } from "chess.js";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

export default function Board() {
  const game = new Chess();
  const rows = game.board();
  const squares: JSX.Element[] = [];

  rows.forEach((row, i) => {
    row.forEach((sq, j) => {
      const dark = (i + j) % 2 === 1;
      const labelColor = dark ? "#f0d9b5" : "#b58863";
      const labelStyle = {
        position: "absolute" as const,
        fontSize: "min(2.8vw, 13px)",
        fontWeight: 700,
        lineHeight: 1,
        color: labelColor,
      };
      squares.push(
        <div
          key={i + "-" + j}
          style={{
            background: dark ? "#b58863" : "#f0d9b5",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {sq && (
            <img
              src={"/pieces/" + sq.color + sq.type.toUpperCase() + ".svg"}
              alt=""
              draggable={false}
              style={{ width: "90%", height: "90%", userSelect: "none" }}
            />
          )}
          {j === 0 && (
            <span style={{ ...labelStyle, top: 2, left: 3 }}>{8 - i}</span>
          )}
          {i === 7 && (
            <span style={{ ...labelStyle, bottom: 2, right: 3 }}>
              {FILES[j]}
            </span>
          )}
        </div>
      );
    });
  });

  return (
    <div
      dir="ltr"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
        gridTemplateRows: "repeat(8, minmax(0, 1fr))",
        width: "min(100%, 480px)",
        aspectRatio: "1",
        margin: "0 auto",
        borderRadius: 6,
        overflow: "hidden",
      }}
    >
      {squares}
    </div>
  );
}