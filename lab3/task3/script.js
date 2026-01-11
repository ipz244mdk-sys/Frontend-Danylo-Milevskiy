
const matrix = [
    [1,  2,  0,  4,  5],
    [6,  6,  6,  7,  8],
    [9, -1, 10, 11, 12],
    [0,  5,  5,  2,  2],
    [13, 14, 15, 16, 17],
    [18, -2, 0, 20, 21],
    [5,  5,  5,  5,  5]
];

const N = matrix.length;    
const M = matrix[0].length; 

console.log("Початкова матриця:", matrix);

let positiveCount = 0;
for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
        if (matrix[i][j] > 0) positiveCount++;
    }
}
console.log("1. Кількість додатних елементів:", positiveCount);

let rowsNoZeros = 0;
for (let i = 0; i < N; i++) {
    if (!matrix[i].includes(0)) rowsNoZeros++;
}
console.log("2. Кількість рядків без нулів:", rowsNoZeros);

let colsWithZeros = 0;
for (let j = 0; j < M; j++) {
    for (let i = 0; i < N; i++) {
        if (matrix[i][j] === 0) {
            colsWithZeros++;
            break; 
        }
    }
}
console.log("3. Кількість стовпців з нулями:", colsWithZeros);

let maxSerieLen = 0;
let rowIdxWithMaxSerie = 0;

for (let i = 0; i < N; i++) {
    let currentSerie = 1;
    let localMax = 1;
    for (let j = 0; j < M - 1; j++) {
        if (matrix[i][j] === matrix[i][j+1]) {
            currentSerie++;
        } else {
            if (currentSerie > localMax) localMax = currentSerie;
            currentSerie = 1;
        }
    }
    if (currentSerie > localMax) localMax = currentSerie;

    if (localMax > maxSerieLen) {
        maxSerieLen = localMax;
        rowIdxWithMaxSerie = i;
    }
}
console.log(`4. Номер рядка з найдовшою серією (${maxSerieLen} шт.):`, rowIdxWithMaxSerie);

console.log("5. Добуток у рядках без від'ємних:");
for (let i = 0; i < N; i++) {
    let hasNegative = matrix[i].some(num => num < 0);
    if (!hasNegative) {
        let product = matrix[i].reduce((acc, val) => acc * val, 1);
        console.log(`Рядок №${i}:`, product);
    }
}

let sumColsNoNeg = 0;
let sumColsWithNeg = 0;

for (let j = 0; j < M; j++) {
    let hasNeg = false;
    let currentSum = 0;
    for (let i = 0; i < N; i++) {
        currentSum += matrix[i][j];
        if (matrix[i][j] < 0) hasNeg = true;
    }

    if (!hasNeg) sumColsNoNeg += currentSum;
    else sumColsWithNeg += currentSum;
}
console.log("6. Сума стовпців без від'ємних елементів:", sumColsNoNeg);
console.log("7. Сума стовпців з від'ємними елементами:", sumColsWithNeg);

let transposed = [];
for (let j = 0; j < M; j++) {
    transposed[j] = [];
    for (let i = 0; i < N; i++) {
        transposed[j][i] = matrix[i][j];
    }
}
console.log("8. Транспонована матриця:", transposed);