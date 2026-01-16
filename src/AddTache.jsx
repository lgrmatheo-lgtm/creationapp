import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddTache({ taskList, setTaskList }) {
    const [label, setLabel] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const value = label.trim();
        if (!value) return;

        const newTask = {
            id: Math.random().toString(36).substr(2, 9),
            label: value,
        };

        setTaskList([...taskList, newTask]);
        setLabel('');

        navigate('/');
    };

    return (
        <div>
            <h1>Ajouter une tâche</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="Titre de la tâche"
                />
                <button type="submit">Ajouter</button>
            </form>
        </div>
    );
}

export default AddTache;
