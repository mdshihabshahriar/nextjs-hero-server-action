import tasksData from "../data/task.json";

export const getTasks = async () => {
  return tasksData.tasks;
}

export const postTask = async (newTask) => {
    newTask.id = tasksData.tasks.length + 1; // Simple ID generation
    tasksData.tasks.push(newTask);
    return {ok: true, message: "Task added successfully"};
}