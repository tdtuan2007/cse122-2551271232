const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoCounter = document.getElementById('todo-counter');

let nextId = 4;
let todos = [
    { id: 1, title: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, title: 'Làm bài tập CSS Grid', done: false },
    { id: 3, title: 'Quay video OBS nộp bài', done: false },
];

const updateCounter = () => {
    const remaining = todos.filter((item) => !item.done).length;
    todoCounter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

const renderTodos = () => {
    todoList.innerHTML = '';

    if (todos.length === 0) {
        const emptyEl = document.createElement('li');
        emptyEl.className = 'trong';
        emptyEl.textContent = 'Chưa có công việc nào trong danh sách.';
        todoList.appendChild(emptyEl);
        updateCounter();
        return;
    }

    const fragment = document.createDocumentFragment();

    todos.forEach((item) => {
        const li = document.createElement('li');
        if (item.done) {
            li.className = 'done';
        }
        li.dataset.id = String(item.id);

        const check = document.createElement('span');
        check.className = 'o-kiem';
        check.setAttribute('aria-hidden', 'true');
        check.textContent = '✓';

        const title = document.createElement('span');
        title.className = 'ten-viec';
        title.textContent = item.title;

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'nut-xoa';
        deleteBtn.textContent = 'Xoá';
        deleteBtn.setAttribute('aria-label', `Xoá việc ${item.title}`);

        li.appendChild(check);
        li.appendChild(title);
        li.appendChild(deleteBtn);
        fragment.appendChild(li);
    });

    todoList.appendChild(fragment);
    updateCounter();
};

const addTodo = (text) => {
    const trimmed = text.trim();
    if (!trimmed) {
        return;
    }

    todos.push({
        id: nextId,
        title: trimmed,
        done: false,
    });
    nextId += 1;
    renderTodos();
};

const toggleTodo = (id) => {
    todos = todos.map((item) => (item.id === id ? { ...item, done: !item.done } : item));
    renderTodos();
};

const deleteTodo = (id) => {
    todos = todos.filter((item) => item.id !== id);
    renderTodos();
};

if (todoForm) {
    todoForm.addEventListener('submit', (event) => {
        event.preventDefault();
        addTodo(todoInput.value);
        todoInput.value = '';
        todoInput.focus();
    });
}

if (todoList) {
    todoList.addEventListener('click', (event) => {
        const itemEl = event.target.closest('li[data-id]');
        if (!itemEl) {
            return;
        }

        const id = Number.parseInt(itemEl.dataset.id, 10);
        if (event.target.closest('.nut-xoa')) {
            deleteTodo(id);
            return;
        }

        toggleTodo(id);
    });
}

renderTodos();
