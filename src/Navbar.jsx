import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={{ marginBottom: '20px' }}>
            <NavLink
                to="/"
                style={({ isActive }) => ({
                    marginRight: '10px',
                    fontWeight: isActive ? 'bold' : 'normal',
                    color: isActive ? 'blue' : 'black',
                })}
            >
                Accueil
            </NavLink>

            <NavLink
                to="/ajouter"
                style={({ isActive }) => ({
                    fontWeight: isActive ? 'bold' : 'normal',
                    color: isActive ? 'blue' : 'black',
                })}
            >
                Ajouter une tâche
            </NavLink>
        </nav>
    );
}

export default Navbar;
