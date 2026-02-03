const Controller = () => { 
    let tasks = [];

    const init = (view, model) => {
        const { input, button, deleteButton, taskList} = view.createView();

        button.addEventListener('click', () => addAddTaskHandler(model, view, input));
        deleteButton.addEventListener('click', () => deleteCompletedTasksHandler(model, view));
        taskList.addEventListener('click', (e) => {changeTaskStatusHandler(e, view)});

        view.renderTasks(tasks);
    }

    const changeTaskStatusHandler = (e, view) => {
            const taskList = document.getElementById('task-list');
            if (e.target && e.target.nodeName === 'LI') {
                const index = Array.from(taskList.children).indexOf(e.target);
                tasks[index].completed = !tasks[index].completed;
                view.renderTasks(tasks);
            }
    }   

    const addAddTaskHandler = (model, view, input) => {
        const text = input.value.trim();  
        if (text !== '') {
            const task = model.createTask(text);
            tasks.push(task);
            view.renderTasks(tasks);
            input.value = '';
        }
    }

    const deleteCompletedTasksHandler = (model, view) => {
        console.log('Deleting completed tasks');
        console.log('Current tasks:', tasks);
        tasks = model.removeTask(tasks);
        console.log('Updated tasks:', tasks);
        view.renderTasks(tasks);
    }   

    return { init, addTaskHandler: addAddTaskHandler, deleteCompletedTasksHandler, changeTaskStatusHandler};
}

const app = Controller();
app.init(View(), Model());