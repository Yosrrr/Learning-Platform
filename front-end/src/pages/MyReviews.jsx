import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchMyReviews = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        console.log('Chargement de mes critiques...');
        const response = await api.get('/users/my-reviews');
        console.log('Mes critiques:', response.data);
        setReviews(response.data);
        setError('');
      } catch (err) {
        console.error('Erreur lors du chargement des critiques:', err);
        setError(err.response?.data?.message || 'Erreur lors du chargement des critiques');
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMyReviews();
  }, [isAuthenticated]);

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette critique ?')) {
      return;
    }

    try {
      await api.delete(`/users/reviews/${reviewId}`);
      setReviews(reviews.filter(review => review._id !== reviewId));
      alert('Critique supprimée avec succès');
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
      alert(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#2c3e50' }}>
        Chargement...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '30px', maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ color: '#2c3e50' }}>Mes Critiques</h1>
        <div style={{
          padding: '20px',
          marginTop: '20px',
          backgroundColor: '#fee',
          color: '#c33',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <p>{error}</p>
          <Link
            to="/courses"
            style={{
              display: 'inline-block',
              marginTop: '15px',
              padding: '10px 20px',
              backgroundColor: '#3498db',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '5px',
              fontWeight: 'bold'
            }}
          >
            Voir les cours
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ color: '#2c3e50' }}>Mes Critiques</h1>

      {reviews.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '50px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          marginTop: '20px'
        }}>
          <p style={{ color: '#666', fontSize: '18px' }}>
            Vous n'avez pas encore laissé de critique
          </p>
          <Link
            to="/courses"
            style={{
              display: 'inline-block',
              marginTop: '20px',
              padding: '12px 30px',
              backgroundColor: '#3498db',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '5px',
              fontWeight: 'bold'
            }}
          >
            Découvrir les cours
          </Link>
        </div>
      ) : (
        <div>
          <p style={{ color: '#666', marginTop: '10px', marginBottom: '20px' }}>
            Total: {reviews.length} critique{reviews.length > 1 ? 's' : ''}
          </p>

          {reviews.map(review => (
            <div key={review._id} style={{
              padding: '20px',
              marginBottom: '20px',
              backgroundColor: 'white',
              borderRadius: '10px',
              border: '1px solid #ddd',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '15px'
              }}>
                <div style={{ flex: 1 }}>
                  {review.course ? (
                    <>
                      <h3 style={{ color: '#2c3e50', marginBottom: '5px' }}>
                        {review.course.title}
                      </h3>
                      <Link
                        to={`/courses/${review.course._id}`}
                        style={{
                          color: '#3498db',
                          textDecoration: 'none',
                          fontSize: '14px'
                        }}
                      >
                        Voir le cours →
                      </Link>
                    </>
                  ) : (
                    <h3 style={{ color: '#999' }}>Cours supprimé</h3>
                  )}
                </div>

                <div style={{ color: '#f39c12', fontSize: '20px' }}>
                  {'⭐'.repeat(review.rating)}
                </div>
              </div>

              <p style={{ color: '#2c3e50', marginBottom: '10px', lineHeight: '1.6' }}>
                {review.comment}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '15px',
                paddingTop: '15px',
                borderTop: '1px solid #eee'
              }}>
                <span style={{ fontSize: '14px', color: '#999' }}>
                  {new Date(review.createdAt).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>

                <button
                  onClick={() => handleDelete(review._id)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#c0392b'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#e74c3c'}
                >
                  🗑️ Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyReviews;