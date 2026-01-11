

const pElements = document.querySelectorAll('#paragraphs p');
const lengthsArray = [];

pElements.forEach(p => {
    lengthsArray.push(p.innerText.length);
});

console.log("Масив довжин абзаців:", lengthsArray);



let arr = [20, 17, 4, -4, 10, -9, 13, 4, 12, 22, 13, 19, 1, 3];

console.log("Найменше значення:", Math.min(...arr));
console.log("Найбільше значення:", Math.max(...arr));

let evenCount = 0, oddCount = 0;
let twoDigitCount = 0;
let positiveCount = 0, negativeCount = 0;

arr.forEach(num => {
    if (num % 2 === 0) evenCount++;
    else oddCount++;

    let absoluteValue = Math.abs(num);
    if (absoluteValue >= 10 && absoluteValue <= 99) {
        twoDigitCount++;
    }

    if (num > 0) positiveCount++;
    else if (num < 0) negativeCount++;
});

console.log(`Парних: ${evenCount}, Непарних: ${oddCount}`);
console.log(`Чисел з двома цифрами: ${twoDigitCount}`);
console.log(`Додатних: ${positiveCount}, Від'ємних: ${negativeCount}`);

let sortedArr = [...arr].sort((a, b) => a - b);
console.log("Відсортований масив:", sortedArr);

let reversedArr = [...arr].reverse();
console.log("Обернений масив:", reversedArr);