import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import AddTache from './AddTache';
import TacheDetail from './TacheDetail';

function App() {
    // State global des tâches
    const [taskList, setTaskList] = useState([]);

    return (
        <div>
            <Navbar />
            <Routes>
                <Route
                    path="/"
                    element={<Home taskList={taskList} setTaskList={setTaskList} />}
                />
                <Route
                    path="/ajouter"
                    element={<AddTache taskList={taskList} setTaskList={setTaskList} />}
                />
                <Route
                    path="/tache/:id"
                    element={<TacheDetail taskList={taskList} />}
                />
            </Routes>
        </div>
    );
}

export default App;
