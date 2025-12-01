import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();

    return (
        <nav style={{
            backgroundColor: '#2c3e50',
            padding: '15px 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                display: 'flex',
                gap: '20px'
            }}>
                <Link to="/" style={{
                    color: '#ecf0f1',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '16px'
                }}>
                    🏠 Accueil
                </Link>
                <Link to="/courses" style={{
                    color: '#ecf0f1',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '16px'
                }}>
                    📚 Cours
                </Link>
            </div>

            <div style={{
                display: 'flex',
                gap: '15px',
                alignItems: 'center'
            }}>
                {isAuthenticated ? (
                    <>
                        <Link to="/profile" style={{
                            color: '#ecf0f1',
                            textDecoration: 'none',
                            fontWeight: 'bold'
                        }}>
                            👤 Profil ({user.username})
                        </Link>
                        <Link to="/my-reviews" style={{
                            color: '#ecf0f1',
                            textDecoration: 'none',
                            fontWeight: 'bold'
                        }}>
                            ⭐ Mes Critiques
                        </Link>
                        <button
                            onClick={logout}
                            style={{
                                padding: '8px 16px',
                                backgroundColor: '#e74c3c',
                                color: '#ecf0f1',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            🚪 Déconnexion
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{
                            color: '#ecf0f1',
                            textDecoration: 'none',
                            fontWeight: 'bold'
                        }}>
                            🔑 Connexion
                        </Link>
                        <Link to="/register" style={{
                            color: '#ecf0f1',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            padding: '8px 16px',
                            backgroundColor: '#27ae60',
                            borderRadius: '5px'
                        }}>
                            ✨ Inscription
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;