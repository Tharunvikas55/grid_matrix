export const makeMatrix = (r, c, fill = 0) =>
    Array.from({ length: r }, () => Array(c).fill(fill));

export const transpose = (m) =>
    m[0].map((_, i) => m.map((row) => row[i]));

export const rotate90 = (m) => transpose(m).map((row) => row.reverse());

export const flipH = (m) => m.map((row) => row.reverse());

export const flipV = (m) => [...m].reverse();

export const randomize = (m) =>
    m.map((row) => row.map(() => Math.floor(Math.random() * 10)));

export const matrixToCSV = (m) =>
    m.map((r) => r.join(",")).join("\n");

export const csvToMatrix = (text) =>
    text
        .trim()
        .split("\n")
        .map((line) => line.split(",").map(Number));
