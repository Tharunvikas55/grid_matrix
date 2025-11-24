import React, { useRef, useEffect, useState } from "react";

export default function CanvasGrid({
  matrix,
  setMatrixCell,
  cellSize = 30,
  paintValue = 1,
}) {
  const canvasRef = useRef(null);
  const [isPainting, setIsPainting] = useState(false);

  const rows = matrix.length;
  const cols = matrix[0].length;

  const width = cols * cellSize;
  const height = rows * cellSize;

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = width;
    canvas.height = height;

    ctx.font = `${cellSize * 0.4}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cellSize;
        const y = r * cellSize;

        ctx.fillStyle = matrix[r][c] !== 0 ? "#3b82f6" : "#1e293b";
        ctx.fillRect(x, y, cellSize, cellSize);

        ctx.strokeStyle = "#0f172a";
        ctx.strokeRect(x, y, cellSize, cellSize);

        ctx.fillStyle = "white";
        ctx.fillText(matrix[r][c], x + cellSize / 2, y + cellSize / 2);
      }
    }
  };

  useEffect(draw, [matrix, cellSize]);

  const getCell = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    return [Math.floor(y / cellSize), Math.floor(x / cellSize)];
  };

  const handleDown = (e) => {
    setIsPainting(true);
    const [r, c] = getCell(e);
    setMatrixCell(r, c, paintValue);
  };

  const handleMove = (e) => {
    if (!isPainting) return;
    const [r, c] = getCell(e);
    setMatrixCell(r, c, paintValue);
  };

  const stop = () => setIsPainting(false);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      onMouseDown={handleDown}
      onMouseMove={handleMove}
      onMouseUp={stop}
      onMouseLeave={stop}
      style={{ border: "1px solid #334155", cursor: "crosshair" }}
    ></canvas>
  );
}
