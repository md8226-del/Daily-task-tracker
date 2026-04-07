let tasks = JSON.parse(localStorage.getItem('proTasks')) || [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function render() {
    taskList.innerHTML = '';
    
    // Filter Logic
    const filteredTasks = tasks.filter(t => {
        if (currentFilter === 'active') return !t.completed;
        if (currentFilter === 'completed') return t.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        
        if (task.isEditing) {
            li.innerHTML = `
                <input type="text" class="edit-input" id="edit-${index}" value="${task.text}">
                <button onclick="saveEdit(${index})">Save</button>
            `;
        } else {
            li.innerHTML = `
                <span class="task-text ${task.completed ? 'done' : ''}" onclick="toggle(${index})">
                    ${task.text}
                </span>
                <div class="btn-group">
                    <button class="edit-btn" onclick="toggleEdit(${index})">Edit</button>
                    <button class="del-btn" onclick="remove(${index})">✕</button>
                </div>
            `;
        }
        taskList.appendChild(li);
    });

    document.getElementById('taskCount').innerText = `${tasks.length} / 15 tasks`;
    localStorage.setItem('proTasks', JSON.stringify(tasks));
}

// --- Actions ---
function addTask() {
    const val = taskInput.value.trim();
    if (val && tasks.length < 15) {
        tasks.push({ text: val, completed: false, isEditing: false });
        taskInput.value = '';
        render();
    }
}

function toggle(idx) {
    tasks[idx].completed = !tasks[idx].completed;
    render();
}

function remove(idx) {
    tasks.splice(idx, 1);
    render();
}

function toggleEdit(idx) {
    tasks[idx].isEditing = true;
    render();
}

function saveEdit(idx) {
    const newVal = document.getElementById(`edit-${idx}`).value.trim();
    if (newVal) {
        tasks[idx].text = newVal;
        tasks[idx].isEditing = false;
        render();
    }
}

// --- Filters ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.active').classList.remove('active');
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        render();
    });
});

addBtn.addEventListener('click', addTask);
render();