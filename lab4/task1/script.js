/**

 * @param {number} m - кількість рядків
 * @param {number} n - кількість стовпців
 */
function generateTable(m, n) {
    const container = document.getElementById('table-container');
    const table = document.createElement('table');

    for (let i = 0; i < m; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < n; j++) {
            const td = document.createElement('td');
            td.textContent = `${i + 1}:${j + 1}`; 
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
}

function createRegistrationForm() {
    const container = document.getElementById('form-container');
    const form = document.createElement('form');

    const createInputGroup = (labelText, inputType) => {
        const div = document.createElement('div');
        div.className = 'form-group';
        const label = document.createElement('label');
        label.textContent = labelText;
        const input = document.createElement('input');
        input.type = inputType;
        div.append(label, input);
        return div;
    };

    form.appendChild(createInputGroup('Логін:', 'text'));
    form.appendChild(createInputGroup('Пароль:', 'password'));
    form.appendChild(createInputGroup('Повторіть пароль:', 'password'));

    const genderDiv = document.createElement('div');
    genderDiv.className = 'form-group';
    const genderLabel = document.createElement('label');
    genderLabel.textContent = 'Стать:';
    genderDiv.appendChild(genderLabel);

    ['чоловік', 'жінка'].forEach(gender => {
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'gender';
        radio.value = gender;
        const label = document.createElement('span');
        label.textContent = ` ${gender} `;
        genderDiv.append(radio, label);
    });
    form.appendChild(genderDiv);

    const cityDiv = document.createElement('div');
    cityDiv.className = 'form-group';
    const cityLabel = document.createElement('label');
    cityLabel.textContent = 'Вкажіть місто:';
    const select = document.createElement('select');
    select.multiple = true; 
    ['Житомир', 'Київ', 'Львів'].forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        select.appendChild(option);
    });
    cityDiv.append(cityLabel, select);
    form.appendChild(cityDiv);

    const interestsDiv = document.createElement('div');
    interestsDiv.className = 'form-group';
    const intLabel = document.createElement('label');
    intLabel.textContent = 'Інтереси:';
    interestsDiv.appendChild(intLabel);

    ['футбол', 'шахи', 'малювання', 'музика'].forEach(interest => {
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        const label = document.createElement('span');
        label.textContent = ` ${interest} `;
        interestsDiv.append(chk, label);
    });
    form.appendChild(interestsDiv);

    const btnDiv = document.createElement('div');
    btnDiv.className = 'buttons';
    const clearBtn = document.createElement('button');
    clearBtn.type = 'reset';
    clearBtn.textContent = 'Очистити';
    const sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.textContent = 'Відправити';
    
    btnDiv.append(clearBtn, sendBtn);
    form.appendChild(btnDiv);

    container.appendChild(form);
}

window.onload = () => {
    generateTable(5, 4); 
    createRegistrationForm(); 
};