
const tableContainers = document.querySelectorAll('.table');

tableContainers.forEach(container => {
    const cells = container.querySelectorAll('td');
    
    for (let i = 0; i < cells.length; i++) {
        if ((i + 1) % 2 === 0) {
            cells[i].classList.add('selected');
        }
    }
});