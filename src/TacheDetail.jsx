import { useParams } from 'react-router-dom';

function TacheDetail({ taskList }) {
    const { id } = useParams();

    const tache = taskList.find((t) => t.id === id);

    if (!tache) return <p>Tâche introuvable</p>;

    return (
        <div>
            <h1>Détail de la tâche</h1>
            <p>ID : {tache.id}</p>
            <p>Label : {tache.label}</p>
        </div>
    );
}

export default TacheDetail;
