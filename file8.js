document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    let tasksArray = [];
    function renderTasks() {
        todoList.innerHTML = ''; 

        tasksArray.forEach((taskText, index) => {
            const listItem = document.createElement('li');
            
            listItem.textContent = taskText;
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.classList.add('delete-btn');
            deleteButton.onclick = () => deleteTask(index);

            listItem.appendChild(deleteButton);
            
            todoList.appendChild(listItem);
        });
    }

    function addTask() {
        const newTask = taskInput.value.trim();

        if (newTask !== '') {
            tasksArray.push(newTask);
            renderTasks(); 
            taskInput.value = '';
            taskInput.focus();
        }
    }

    function deleteTask(index) {
        tasksArray.splice(index, 1); 
        renderTasks();
    }
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    renderTasks();
});
