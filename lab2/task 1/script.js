
document.body.style.fontFamily = "Arial";

const paragraphs = document.querySelectorAll('p');

paragraphs[0].style.color = "orange";
paragraphs[0].style.backgroundColor = "yellow";
paragraphs[0].style.fontSize = "16px";
paragraphs[0].style.padding = "5px";
paragraphs[0].style.textAlign = "center";

paragraphs[1].style.color = "blue";
paragraphs[1].style.backgroundColor = "lightblue";
paragraphs[1].style.fontSize = "14px";
paragraphs[1].style.padding = "5px";
paragraphs[1].style.textAlign = "right";

paragraphs[2].style.color = "red";
paragraphs[2].style.backgroundColor = "lightpink"; 
paragraphs[2].style.fontSize = "12px";
paragraphs[2].style.padding = "5px";
paragraphs[2].style.textAlign = "left";



const table = document.getElementById('myTable');
const rows = table.rows;

for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < rows[i].cells.length; j++) {
    
        if ((i + j) % 2 === 0) {
            rows[i].cells[j].classList.add('selected');
        }
    }
}