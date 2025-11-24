import React, { useState } from "react";
import CanvasGrid from "./components/CanvasGrid";
import {
  makeMatrix,
  transpose,
  rotate90,
  flipH,
  flipV,
  randomize,
  matrixToCSV,
  csvToMatrix,
} from "./lib/matrixUtils";

export default function App() {
  const [rows, setRows] = useState(15);
  const [cols, setCols] = useState(20);
  const [cellSize, setCellSize] = useState(30);
  const [paintValue, setPaintValue] = useState(1);

  const [matrix, setMatrix] = useState(() => makeMatrix(rows, cols));

  const setMatrixCell = (r, c, v) => {
    setMatrix((prev) => {
      const copy = prev.map((row) => row.slice());
      if (copy[r] && copy[r][c] !== undefined) copy[r][c] = v;
      return copy;
    });
  };

  const resize = () => setMatrix(makeMatrix(rows, cols));

  const exportCSV = () => {
    const blob = new Blob([matrixToCSV(matrix)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "matrix.csv";
    a.click();
  };

  const importCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    file.text().then((txt) => {
      const m = csvToMatrix(txt);
      setRows(m.length);
      setCols(m[0].length);
      setMatrix(m);
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <div className="panel">
        <h2>React Matrix / Grid Visualizer (Canvas)</h2>

        <div>
          <label>Rows:</label>
          <input value={rows} onChange={(e) => setRows(+e.target.value)} />
          <label>Cols:</label>
          <input value={cols} onChange={(e) => setCols(+e.target.value)} />
          <button className="btn" onClick={resize}>
            Apply
          </button>
        </div>

        <div>
          <label>Cell size:</label>
          <input
            value={cellSize}
            onChange={(e) => setCellSize(+e.target.value)}
          />
          <label>Paint value:</label>
          <input
            value={paintValue}
            onChange={(e) => setPaintValue(+e.target.value)}
          />
        </div>

        <div>
          <button className="btn" onClick={() => setMatrix(transpose(matrix))}>
            Transpose
          </button>
          <button className="btn" onClick={() => setMatrix(rotate90(matrix))}>
            Rotate 90°
          </button>
          <button className="btn" onClick={() => setMatrix(flipH(matrix))}>
            Flip H
          </button>
          <button className="btn" onClick={() => setMatrix(flipV(matrix))}>
            Flip V
          </button>
          <button className="btn" onClick={() => setMatrix(randomize(matrix))}>
            Randomize
          </button>
          <button
            className="btn"
            onClick={() => setMatrix(makeMatrix(rows, cols))}
          >
            Clear
          </button>
        </div>

        <div>
          <button className="btn" onClick={exportCSV}>
            Export CSV
          </button>
          <input type="file" onChange={importCSV} />
        </div>
      </div>

      <CanvasGrid
        matrix={matrix}
        setMatrixCell={setMatrixCell}
        cellSize={cellSize}
        paintValue={paintValue}
      />
    </div>
  );
}
