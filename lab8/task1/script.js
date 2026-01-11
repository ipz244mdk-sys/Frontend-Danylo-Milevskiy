document.addEventListener('DOMContentLoaded', () => {

    setInterval(() => {
        const now = new Date();
        document.getElementById('live-clock').innerText = now.toLocaleTimeString();
    }, 1000);

    document.querySelectorAll('.timer-block').forEach(block => {
        const display = block.querySelector('.timer-display');
        const startVal = block.dataset.start;
        let timerId = null;
        let currentTimeInSeconds = parseTime(startVal);

        function parseTime(str) {
            const [h, m, s] = str.split(':').map(Number);
            return h * 3600 + m * 60 + s;
        }

        function formatTime(totalSeconds) {
            const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
            const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
            const s = (totalSeconds % 60).toString().padStart(2, '0');
            return `${h}:${m}:${s}`;
        }

        block.querySelector('.start').onclick = () => {
            if (timerId) return;
            timerId = setInterval(() => {
                if (currentTimeInSeconds <= 0) {
                    clearInterval(timerId);
                    timerId = null;
                    return;
                }
                currentTimeInSeconds--;
                display.innerText = formatTime(currentTimeInSeconds);
            }, 1000);
        };

        block.querySelector('.stop').onclick = () => {
            clearInterval(timerId);
            timerId = null;
        };

        block.querySelector('.reset').onclick = () => {
            clearInterval(timerId);
            timerId = null;
            currentTimeInSeconds = parseTime(startVal);
            display.innerText = startVal;
        };
    });

    const imgElement = document.getElementById('slideshow-img');
    const images = [
        "https://picsum.photos/id/10/400/250",
        "https://picsum.photos/id/20/400/250",
        "https://picsum.photos/id/30/400/250",
        "https://picsum.photos/id/40/400/250"
    ];
    let imgIndex = 0;
    setInterval(() => {
        imgIndex = (imgIndex + 1) % images.length;
        imgElement.src = images[imgIndex];
    }, 3000);

    const boxes = document.querySelectorAll('.bouncing-box');
    boxes.forEach(box => {
        let x = Math.random() * (window.innerWidth - 50);
        let y = Math.random() * (window.innerHeight - 50);
        let dx = (Math.random() - 0.5) * 10;
        let dy = (Math.random() - 0.5) * 10;

        function animate() {
            x += dx;
            y += dy;

            if (x <= 0 || x >= window.innerWidth - 50) dx *= -1;
            if (y <= 0 || y >= window.innerHeight - 50) dy *= -1;

            box.style.left = x + 'px';
            box.style.top = y + 'px';

            requestAnimationFrame(animate); 
            
        }
        animate();
    });
});