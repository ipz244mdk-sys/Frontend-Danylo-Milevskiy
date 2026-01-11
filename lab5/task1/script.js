window.addEventListener('DOMContentLoaded', () => {

    // --- Завдання 1 (Нове): Мови ---
    const btnLangOk = document.getElementById('btn-lang-ok');
    const langResult = document.getElementById('lang-result');

    if (btnLangOk) {
        btnLangOk.onclick = () => {
            const selected = Array.from(document.querySelectorAll('.lang-ch'))
                .filter(ch => ch.checked)
                .map(ch => ch.value);
            
            if (selected.length > 0) {
                langResult.textContent = selected.join(', ');
                langResult.style.display = 'block';
            } else {
                langResult.style.display = 'none';
            }
        };
    }

    // --- Завдання 1 & 2 (Старе): Пошта ---
    const mailChecks = document.querySelectorAll('.mail-ch');
    const display = document.getElementById('email-display');
    const showCheckedBtn = document.getElementById('show-checked');

    function syncEmails() {
        const active = Array.from(mailChecks).filter(i => i.checked).map(i => i.value);
        display.textContent = "Вибрані адреси: " + active.join(', ');
    }
    
    mailChecks.forEach(ch => ch.addEventListener('change', syncEmails));
    if (showCheckedBtn) showCheckedBtn.onclick = syncEmails;

    // --- Завдання 3 & 4: Математика ---
    let score = 0;
    let correctAns = 0;

    function nextQuestion() {
        const n1 = Math.floor(Math.random() * 9) + 1;
        const n2 = Math.floor(Math.random() * 9) + 1;
        correctAns = n1 * n2;
        document.getElementById('question-text').textContent = `Завдання: ${n1} x ${n2} = ?`;
        
        const opts = [correctAns, correctAns + 5, correctAns - 2].sort(() => Math.random() - 0.5);
        const radioArea = document.getElementById('radio-options');
        radioArea.innerHTML = "";
        opts.forEach(o => {
            const lbl = document.createElement('label');
            lbl.innerHTML = `<input type="radio" name="ans" value="${o}"> ${o} `;
            lbl.onclick = () => checkMath(o);
            radioArea.appendChild(lbl);
        });
    }

    function checkMath(val) {
        const feedback = document.getElementById('math-feedback');
        if (parseInt(val) === correctAns) {
            score++;
            feedback.textContent = "Вірно!"; feedback.style.color = "green";
        } else {
            feedback.textContent = "Помилка!"; feedback.style.color = "red";
        }
        document.getElementById('score').textContent = score;
    }

    document.getElementById('btn-next').onclick = nextQuestion;
    document.getElementById('btn-check').onclick = () => checkMath(document.getElementById('user-input').value);

    // --- Завдання 5: Галерея ---
    document.querySelectorAll('.gallery-item').forEach(img => {
        img.onclick = () => img.classList.toggle('active');
    });

    // --- Завдання 6: Фокус ---
    const wrapper = document.querySelector('.form-wrapper');
    document.querySelectorAll('.form-wrapper input').forEach(inp => {
        inp.onfocus = () => wrapper.classList.add('highlight');
        inp.onblur = () => wrapper.classList.remove('highlight');
    });

    // --- Завдання 7 & 8: Трансформація ---
    const box = document.getElementById('box-to-change');
    document.getElementById('size-range').oninput = (e) => {
        box.style.width = e.target.value + 'px';
        box.style.height = e.target.value + 'px';
    };
    document.getElementById('rotate-range').oninput = (e) => {
        box.style.transform = `rotate(${e.target.value}deg)`;
    };

    let zoomed = false;
    document.getElementById('btn-scale').onclick = () => {
        zoomed = !zoomed;
        document.getElementById('img-target').style.transform = zoomed ? 'scale(2)' : 'scale(1)';
    };

    // --- Завдання 9: Кошик ---
    let count = 0;
    document.querySelectorAll('.order-btn').forEach(b => {
        b.onclick = () => {
            count++;
            document.getElementById('cart-count').textContent = count;
            alert(`Додано: ${b.dataset.product}`);
        };
    });

    // --- Завдання 10: Слайдер ---
    let currentSlide = 0;
    const track = document.getElementById('slides-track');
    document.querySelector('.slider').onclick = () => {
        currentSlide = (currentSlide + 1) % 3;
        track.style.transform = `translateX(-${currentSlide * 400}px)`;
    };
});