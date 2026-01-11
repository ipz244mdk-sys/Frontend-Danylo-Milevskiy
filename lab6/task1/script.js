window.addEventListener('DOMContentLoaded', () => {

    // 1. Таблиця
    document.getElementById('add-user-btn').onclick = () => {
        const t = document.getElementById('user-table').querySelector('tbody');
        const n = document.getElementById('name-in').value;
        const s = document.getElementById('surname-in').value;
        if(n && s) {
            let row = t.insertRow();
            row.insertCell(0).innerText = t.rows.length;
            row.insertCell(1).innerText = n;
            row.insertCell(2).innerText = s;
        }
    };

    // 2. Нулі і одиниці
    document.getElementById('draw-bin-btn').onclick = () => {
        const out = document.getElementById('bin-output');
        out.innerHTML = '';
        document.getElementById('bin-text').value.split('').forEach(v => {
            const d = document.createElement('div');
            d.className = 'sq';
            d.style.background = (v === '1') ? 'black' : 'white';
            out.appendChild(d);
        });
    };

    // 3. Градієнт
    let colors = [];
    document.querySelectorAll('#grad-pal .swatch').forEach(s => {
        s.onclick = () => {
            const c = s.dataset.c;
            s.classList.toggle('act');
            if(colors.includes(c)) colors = colors.filter(x => x !== c);
            else colors.push(c);
            const box = document.getElementById('grad-box');
            box.style.background = colors.length > 1 ? `linear-gradient(to right, ${colors.join(',')})` : (colors[0] || 'white');
        };
    });

    // 4. Редагування
    document.getElementById('edit-area').onclick = (e) => {
        const block = e.target.closest('.block');
        if(e.target.classList.contains('del-b')) block.remove();
        if(e.target.classList.contains('edit-b')) {
            const span = block.querySelector('.txt');
            const area = document.createElement('textarea');
            area.value = span.innerText;
            area.onblur = () => { span.innerText = area.value; area.replaceWith(span); };
            span.replaceWith(area);
            area.focus();
        }
    };

    // 5. Малювання
    let curC = 'green';
    document.querySelectorAll('.p-swatch').forEach(p => p.onclick = () => curC = p.dataset.c);
    const canv = document.getElementById('pixel-canvas');
    for(let i=0; i<30; i++) {
        const c = document.createElement('div');
        c.className = 'p-cell';
        c.onclick = () => c.style.background = curC;
        canv.appendChild(c);
    }

    // 6. Карта
    document.getElementById('game-card').onclick = function() {
        this.classList.toggle('flip');
    };

    // 7. Форум
    document.getElementById('forum-send').onclick = () => {
        const inp = document.getElementById('forum-input');
        if(inp.value) {
            const p = document.getElementById('posts');
            p.innerHTML += `<div><b>Користувач:</b> ${inp.value}</div>`;
            inp.value = '';
        }
    };

    // 8. Книги
    document.getElementById('books').onclick = (e) => {
        if(e.target.tagName === 'LI') {
            document.querySelectorAll('#books li').forEach(l => l.classList.remove('sel'));
            e.target.classList.add('sel');
        }
    };

});