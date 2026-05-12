import AddTask from '@/components/AddTask';
import TaskCard from '@/components/TaskCard';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const TasksPage = async () => {
    const tasks = await getTasks();
    return (
        <div>
            <h2>Tasks: {tasks.length}</h2>
            <AddTask createATask = {createATask} />
            <Link href="/task/new" className="text-blue-500"><Button>Go to New Task Page</Button></Link>
            <div className = "grid grid-cols-3 gap-4 pt-8">
                {
                    tasks.map(task => <TaskCard key={task.id} task={task} />
                )
                }
            </div>
        </div>
    );
};

export default TasksPage;