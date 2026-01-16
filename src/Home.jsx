import { useState } from 'react';
import { Link } from 'react-router-dom';

function Home({ taskList, setTaskList }) {
    const [inputValue, setInputValue] = useState('');

    const handleAddTask = () => {
        const value = inputValue.trim();
        if (!value) return;

        const newTask = {
            id: Math.random().toString(36).substr(2, 9),
            label: value,
        };

        setTaskList([...taskList, newTask]);
        setInputValue('');
    };

    const handleDeleteTask = (taskId) => {
        setTaskList(taskList.filter(task => task.id !== taskId));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleAddTask();
    };

    return (
        <div>
            <h1>Ma liste de tâches</h1>

            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Écrire une tâche..."
            />

            <button onClick={handleAddTask}>Ajouter</button>

            {taskList.length === 0 && <p>Aucune tâche pour le moment.</p>}

            {taskList.map((task) => (
                <div key={task.id}>
                    <Link to={`/tache/${task.id}`} style={{ marginRight: '10px' }}>
                        {task.label}
                    </Link>
                    <button onClick={() => handleDeleteTask(task.id)}>Supprimer</button>
                </div>
            ))}
        </div>
    );
}

export default Home;
