const Model = () => {
    const createTask = (text) => {
        // create a new task object
        const task = {
            text: text,
            completed: false,
            id: Date.now()
        };

        return task;
    }

    const removeTask = (tasks) => {
        return tasks.filter(task => task.completed !== true);
    }

    return { createTask, removeTask };
}