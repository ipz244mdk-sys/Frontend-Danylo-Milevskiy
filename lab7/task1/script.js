document.addEventListener('DOMContentLoaded', () => {

    const dragContainer = document.getElementById('drag-container');
    dragContainer.onmousedown = function(e) {
        let box = e.target.closest('.draggable-box');
        if (!box) return;

        let shiftX = e.clientX - box.getBoundingClientRect().left;
        let shiftY = e.clientY - box.getBoundingClientRect().top;

        function moveAt(pageX, pageY) {
            let left = pageX - shiftX - dragContainer.getBoundingClientRect().left;
            let top = pageY - shiftY - dragContainer.getBoundingClientRect().top;

            // Обмеження межами
            if (left < 0) left = 0;
            if (top < 0) top = 0;
            if (left > dragContainer.clientWidth - box.offsetWidth) left = dragContainer.clientWidth - box.offsetWidth;
            if (top > dragContainer.clientHeight - box.offsetHeight) top = dragContainer.clientHeight - box.offsetHeight;

            box.style.left = left + 'px';
            box.style.top = top + 'px';
        }

        function onMouseMove(e) { moveAt(e.clientX, e.clientY); }
        document.addEventListener('mousemove', onMouseMove);

        document.onmouseup = function() {
            document.removeEventListener('mousemove', onMouseMove);
            document.onmouseup = null;
        };
    };

    const circlesArea = document.getElementById('circles-area');
    let circles = [];
    let activeIdx = 0;

    for (let i = 0; i < 20; i++) {
        let c = document.createElement('div');
        let r = Math.floor(Math.random() * 21) + 10; // радіус 10-30
        c.className = 'circle';
        c.style.width = c.style.height = (r * 2) + 'px';
        c.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        c.style.left = Math.random() * (circlesArea.clientWidth - 60) + 'px';
        c.style.top = Math.random() * (circlesArea.clientHeight - 60) + 'px';
        circlesArea.appendChild(c);
        circles.push(c);
    }
    circles[0].classList.add('active');

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            circles[activeIdx].classList.remove('active');
            activeIdx = e.shiftKey ? (activeIdx - 1 + 20) % 20 : (activeIdx + 1) % 20;
            circles[activeIdx].classList.add('active');
        }
        let active = circles[activeIdx];
        let x = parseInt(active.style.left);
        let y = parseInt(active.style.top);
        if (e.key === 'ArrowLeft') active.style.left = (x - 10) + 'px';
        if (e.key === 'ArrowRight') active.style.left = (x + 10) + 'px';
        if (e.key === 'ArrowUp') active.style.top = (y - 10) + 'px';
        if (e.key === 'ArrowDown') active.style.top = (y + 10) + 'px';
    });

    const escBtn = document.getElementById('escape-btn');
    const escArea = document.getElementById('escape-container');
    escBtn.onmouseover = () => {
        let newX = Math.random() * (escArea.clientWidth - escBtn.offsetWidth);
        let newY = Math.random() * (escArea.clientHeight - escBtn.offsetHeight);
        escBtn.style.left = newX + 'px';
        escBtn.style.top = newY + 'px';
    };

    document.getElementById('selectable-list').onclick = function(e) {
        if (e.target.tagName !== 'LI') return;
        if (!e.ctrlKey && !e.metaKey) {
            this.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
        }
        e.target.classList.toggle('selected');
    };

    const thumb = document.getElementById('slider-thumb');
    const slider = document.getElementById('slider-root');

    thumb.onmousedown = function(e) {
        e.preventDefault();
        function move(e) {
            let x = e.clientX - slider.getBoundingClientRect().left - thumb.offsetWidth / 2;
            if (x < 0) x = 0;
            let max = slider.offsetWidth - thumb.offsetWidth;
            if (x > max) x = max;
            thumb.style.left = x + 'px';
        }
        document.addEventListener('mousemove', move);
        document.onmouseup = () => {
            document.removeEventListener('mousemove', move);
            document.onmouseup = null;
        };
    };
});