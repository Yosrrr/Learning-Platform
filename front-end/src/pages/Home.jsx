import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '30px',
      textAlign: 'center'
    }}>
      <h1 style={{
        fontSize: '48px',
        color: '#2c3e50',
        marginBottom: '20px'
      }}>
        Bienvenue sur notre plateforme de cours
      </h1>

      <p style={{
        fontSize: '20px',
        color: '#666',
        maxWidth: '600px',
        marginBottom: '40px',
        lineHeight: '1.6'
      }}>
        Découvrez des milliers de cours en ligne pour développer vos compétences
        et atteindre vos objectifs professionnels.
      </p>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <Link
          to="/courses"
          style={{
            padding: '15px 40px',
            backgroundColor: '#3498db',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            fontSize: '18px',
            fontWeight: 'bold'
          }}
        >
          📚 Explorer les cours
        </Link>

        <Link
          to="/register"
          style={{
            padding: '15px 40px',
            backgroundColor: '#27ae60',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            fontSize: '18px',
            fontWeight: 'bold'
          }}
        >
          ✨ S'inscrire gratuitement
        </Link>
      </div>

      <div style={{
        marginTop: '60px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '30px',
        maxWidth: '800px',
        width: '100%'
      }}>
        <div style={{
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>🎓</div>
          <h3>Cours variés</h3>
          <p style={{ color: '#666' }}>Des cours dans tous les domaines</p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>👨‍🏫</div>
          <h3>Experts</h3>
          <p style={{ color: '#666' }}>Apprenez avec les meilleurs</p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>⭐</div>
          <h3>Certifications</h3>
          <p style={{ color: '#666' }}>Obtenez des certificats</p>
        </div>
      </div>
    </div>
  );
}

export default Home;