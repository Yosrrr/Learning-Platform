import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '70vh',
      padding: '30px',
      textAlign: 'center'
    }}>
      <div style={{
        fontSize: '120px',
        fontWeight: 'bold',
        color: '#3498db',
        marginBottom: '20px'
      }}>
        404
      </div>

      <h1 style={{
        fontSize: '32px',
        color: '#2c3e50',
        marginBottom: '15px'
      }}>
        Page non trouvée
      </h1>

      <p style={{
        fontSize: '18px',
        color: '#666',
        marginBottom: '30px',
        maxWidth: '500px'
      }}>
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>

      <div style={{
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <Link
          to="/"
          style={{
            padding: '12px 30px',
            backgroundColor: '#3498db',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          🏠 Retour à l'accueil
        </Link>

        <Link
          to="/courses"
          style={{
            padding: '12px 30px',
            backgroundColor: '#27ae60',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          📚 Voir les cours
        </Link>
      </div>

      <div style={{
        marginTop: '50px',
        fontSize: '80px',
        opacity: 0.2
      }}>
        🔍
      </div>
    </div>
  );
}

export default NotFound;