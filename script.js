'use strict';

const table = document.querySelector('table');
const todo = document.getElementById('todo');
const priority = document.querySelector('select');
const deadline = document.querySelector('input[type="date"]');
const submit = document.getElementById('submit');

submit.addEventListener('click', () =>{
    const item = {};

    if (todo.value !== '') {
        item.todo = todo.value;
    } else {
        item.todo = 'ダミーTODO';
    }

    item.priority = priority.value;

    if (deadline.value !== '') {
        item.deadline = deadline.value;
    } else {
        const date = new Date();
        item.deadline = date.toLocaleDateString();
    }

    // if (deadline.value === '') {
    //     window.alert('期限を入力してください');
    //     return;
    // };

    //item.todo = todo.value;
    //item.priority = priority.value;
    //item.deadline = deadline.value;
    item.done = false;

    console.log(item);

    todo.value = '';
    priority.value = '普';
    deadline.value = '';

    const tr = document.createElement('tr');
    
    for (const prop in item) {
        const td = document.createElement('td');
        if (prop === 'done') {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = item[prop];
            td.appendChild(checkbox);   
        } else {
            td.textContent = item[prop];
        }
        tr.appendChild(td);
    }

    table.append(tr);
});

//https://zenn.dev/ojk/books/intro-to-javascript/viewer/js-todolist#:~:text=(tr)%3B%0A%7D)%3B-,%E3%83%87%E3%83%BC%E3%82%BF%E3%82%92%E3%82%B9%E3%83%88%E3%83%AC%E3%83%BC%E3%82%B8%E3%81%AB%E8%A8%98%E9%8C%B2%E3%81%99%E3%82%8B,-%E3%81%9B%E3%81%A3%E3%81%8B%E3%81%8F%E5%85%A5%E5%8A%9B%E3%81%97%E3%81%9F