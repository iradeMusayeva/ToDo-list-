let todos = [{
        id: 1,
        text: "JavaScript öyrənmək",
        completed: false,
        createdAt: new Date()
    },
    {
        id: 2,
        text: "DOM manipulyasiyası",
        completed: true,
        createdAt: new Date()
    },
    {
        id: 3,
        text: "Event handling",
        completed: false,
        createdAt: new Date()
    }
];
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const totalTodos = document.getElementById('totalTodos');
const completedTodos = document.getElementById('completedTodos');

let nextId = 4;

function renderTodos() {
    todoList.innerHTML = " "
    for (let i = 0; i < todos.length; i++) {
        const todo = todos[i];
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`
        li.innerHTML = `
            <div class="todo-content">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                       onchange="toggleTodo(${todo.id})">
                <span class="todo-text">${todo.text}</span>
                <span class="todo-date">${formatDate(todo.createdAt)}</span>
            </div>
            <div class="todo-actions">
                <button onclick="editTodo(${todo.id})" class="edit-btn">Dəyişdir</button>
                <button onclick="deleteTodo(${todo.id})" class="delete-btn">Sil</button>
            </div>
        `;
        todoList.appendChild(li);
    }
    updateStats();
}

function updateStats() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;

    totalTodos.textContent = `Cəmi: ${total}`;
    completedTodos.textContent = `Tamamlanan: ${completed}`;
}

function formatDate(date) {
    return date.toLocaleDateString('az-AZ', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        alert('Zəhmət olmasa tapşırıq mətnini daxil edin!');
        return;
    }
    const newTodo = {
        id: nextId++,
        text: text,
        completed: false,
        createdAt: new Date()
    };
    todos.push(newTodo);
    todoInput.value = '';
    renderTodos();
}

function toggleTodo(id) {
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos[i].completed = !todos[i].completed;
            break;
        }
    }
    renderTodos();
}

function editTodo(id) {
    const newText = prompt('Tapşırığı dəyişdirin:');
    if (newText === null || newText.trim() === '') return;
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos[i].text = newText.trim();
            break;
        }
    }
    renderTodos();
}

function deleteTodo(id) {
    if (confirm('Bu tapşırığı silmək istədiyinizə əminsiniz?')) {
        // Use for loop to find and remove todo
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].id === id) {
                todos.splice(i, 1);
                break;
            }
        }
        renderTodos();
    }
}
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});


document.addEventListener('DOMContentLoaded', function() {
    renderTodos();
});