let text = `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt ea earum incidunt minima nihil. Blanditiis consectetur cumque debitis delectus dolor dolorem dolorum, eos laboriosam, modi nemo, quasi quos sint voluptatibus!`;

let indices = [12, 6, 18, 25];
let customString = indices.map(index => text[index]).join('');
console.log("Рядок за індексами (12, 6, 18, 25):", customString);

console.log("Нижній регістр:", text.toLowerCase());

console.log("Позиції 'in':");
let target = "in";
let pos = text.indexOf(target);
while (pos !== -1) {
    console.log(pos);
    pos = text.indexOf(target, pos + 1);
}

let wordsArray = text.split(" ");
console.log("Масив слів:", wordsArray);

let reversedText = text.split("").reverse().join("");
console.log("Інвертований текст:", reversedText);

function ucFirst(txt) {
    if (!txt) return txt; 
    let newTxt = txt[0].toUpperCase() + txt.slice(1);
    return newTxt;
}

console.log("Результат ucFirst('some text'):", ucFirst('some text'));