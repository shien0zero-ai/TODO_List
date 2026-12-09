'use strict';

const table = document.querySelector('table');
const todo = document.getElementById('todo');
const priority = document.querySelector('select');
const deadline = document.querySelector('input[type="date"]');
const submit = document.getElementById('submit');
const storage = localStorage;

const filterButton = document.createElement('button');
filterButton.textContent = '優先度（高）で絞り込み';
filterButton.id = 'priority';
const main = document.querySelector('main');
main.appendChild(filterButton);

const remove = document.createElement('button');
remove.textContent = '完了したTODOを削除する';
remove.id = 'remove';
const br = document.createElement('br');
main.appendChild(br);
main.appendChild(remove);

let list = [];

const addItem = (item) => {
    const tr = document.createElement('tr');

    for (const prop in item) {
        const td = document.createElement('td');
        if (prop === 'done') {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = item[prop];
            td.appendChild(checkbox);

            checkbox.addEventListener('change', (ev) => {
                item.done = ev.currentTarget.checked;
                storage.todoList = JSON.stringify(list);
            });
        } else {
            td.textContent = item[prop];
        }
        tr.append(td);
    }
    table.append(tr);
};

const clearTable = () => {
    const trList = Array.from(document.getElementsByTagName('tr'));
    trList.shift();
    for (const tr of trList) {
        tr.remove();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    //let list = [];
    const json = storage.todoList;
    if (json === undefined) {
        return;
    }

    list = JSON.parse(json);
    
    for (const item of list) {
        addItem(item);
    }
});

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

    addItem(item);

    list.push(item);
    storage.todoList = JSON.stringify(list);

    todo.value = '';
    priority.value = '普';
    deadline.value = '';
});

filterButton.addEventListener('click', () => {
    clearTable();

    for (const item of list) {
        if (item.priority === '高') {
            addItem(item);
        }
    }
});

remove.addEventListener('click', () => {
    clearTable();
    list = list.filter((item) => item.done === false    );
    
    for (const item of list) {
        addItem(item);
    }

    storage.todoList = JSON.stringify(list);
});