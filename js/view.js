const View = () => {
    const createView = () => {
        const app = document.getElementById('app');

        // capture the task input to the app
        const input = document.getElementById('task-input');

        // capture the button to the app
        const button = document.getElementById('add-task-button');
        
        // capture the delete completed tasks button
        const deleteButton = document.getElementById('delete-completed-button') ;

        // add the task list to the app
        const taskList = document.getElementById('task-list');
        
        return { input, button, deleteButton, taskList };
    }

    const renderTasks = (tasks) => {
        const taskList = document.getElementById('task-list');
        taskList.innerHTML = '';

        tasks.forEach((task) => {
            const li = document.createElement('li');
            li.innerText = task.text;
            if (task.completed) {
                li.style.textDecoration = 'line-through';
            }
            taskList.appendChild(li);
        });
    }

    return { createView, renderTasks };
}