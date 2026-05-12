'use server';
import { revalidatePath } from "next/cache";
import { postTask } from "./tasks";     
import { redirect } from "next/navigation";

export const createATask = async (formData) => {
    'use server';
    // const title = formData.get('title');
    // const description = formData.get('description');
    // const priority = formData.get('priority');
    // const status = formData.get('status');
    // const assignee = formData.get('assignee');

    // const newTask = {title, description, priority, status, assignee};

    const newTask = Object.fromEntries(formData.entries());

    console.log('Adding a task:', newTask);

    const res = await postTask(newTask);
    if(res.ok){
        revalidatePath('/task');
    }
    return res;
}

export const newTaskAction = async (formData) => {
    const newTask = Object.fromEntries(formData.entries());
    console.log('Adding a task:', newTask);

    const res = await postTask(newTask);
    if(res.ok){
        revalidatePath('/task');
        redirect('/task');
    }
    return res;
}