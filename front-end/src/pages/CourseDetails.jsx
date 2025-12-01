import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [reviewsError, setReviewsError] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Chargement du cours:', id);
        
        // Charger le cours
        const courseRes = await api.get(`/courses/${id}`);
        console.log('Cours chargé:', courseRes.data);
        setCourse(courseRes.data);

        // Charger les reviews
        try {
          console.log('Chargement des reviews...');
          const reviewsRes = await api.get(`/courses/${id}/reviews`);
          console.log('Reviews chargées:', reviewsRes.data);
          setReviews(reviewsRes.data);
        } catch (reviewErr) {
          console.error('Erreur lors du chargement des critiques:', reviewErr);
          setReviewsError('Impossible de charger les critiques');
          setReviews([]); // Mettre un tableau vide si erreur
        }
      } catch (err) {
        console.error('Erreur lors du chargement du cours:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleEnroll = async () => {
    console.log('=== Tentative d\'inscription ===');
    console.log('isAuthenticated:', isAuthenticated);
    console.log('Token dans localStorage:', localStorage.getItem('token') ? 'Présent' : 'Absent');

    if (!isAuthenticated) {
      console.log('Utilisateur non authentifié, redirection vers /login');
      navigate('/login');
      return;
    }

    try {
      console.log('Envoi de la requête d\'inscription pour le cours:', id);
      const response = await api.post(`/courses/${id}/enroll`);
      console.log('Réponse:', response.data);
      
      alert('Inscription réussie !');
      
      // Recharger le cours
      const res = await api.get(`/courses/${id}`);
      setCourse(res.data);
    } catch (err) {
      console.error('Erreur complète:', err);
      console.error('Réponse du serveur:', err.response?.data);
      alert(err.response?.data?.message || 'Erreur lors de l\'inscription');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      console.log('Envoi de la review...');
      const response = await api.post(`/courses/${id}/reviews`, {
        rating,
        comment
      });

      console.log('Review ajoutée:', response.data);
      setReviews([response.data, ...reviews]);
      setRating(5);
      setComment('');
      alert('Critique ajoutée avec succès !');
    } catch (err) {
      console.error('Erreur lors de l\'ajout de la critique:', err);
      setSubmitError(err.response?.data?.message || 'Erreur lors de l\'ajout de la critique');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#2c3e50' }}>
        Chargement...
      </div>
    );
  }

  if (!course) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#2c3e50' }}>
        Cours non trouvé
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ color: '#2c3e50' }}>{course.title}</h1>
      <p style={{ fontSize: '18px', color: '#666', marginTop: '15px' }}>
        {course.description}
      </p>

      <div style={{
        marginTop: '20px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px'
      }}>
        <p style={{ color: '#2c3e50' }}>
          <strong>Instructeur:</strong> {course.instructor}
        </p>
        <p style={{ color: '#2c3e50' }}>
          <strong>Étudiants inscrits:</strong> {course.students?.length || 0}
        </p>
      </div>

      <button
        onClick={handleEnroll}
        style={{
          marginTop: '20px',
          padding: '15px 30px',
          backgroundColor: '#27ae60',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          transition: 'background-color 0.3s'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#229954'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#27ae60'}
      >
        S'inscrire au cours
      </button>

      {/* Formulaire d'ajout de review */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '10px',
        border: '1px solid #ddd'
      }}>
        <h3 style={{ color: '#2c3e50' }}>Laisser une critique</h3>

        {submitError && (
          <div style={{
            padding: '10px',
            marginTop: '10px',
            backgroundColor: '#fee',
            color: '#c33',
            borderRadius: '5px'
          }}>
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmitReview} style={{ marginTop: '15px' }}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '5px',
              color: '#2c3e50',
              fontWeight: 'bold'
            }}>
              Note:
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              style={{
                padding: '10px',
                border: '2px solid #ddd',
                borderRadius: '5px',
                fontSize: '16px',
                color: '#2c3e50',
                backgroundColor: 'white'
              }}
            >
              <option value={1}>⭐ 1 étoile</option>
              <option value={2}>⭐⭐ 2 étoiles</option>
              <option value={3}>⭐⭐⭐ 3 étoiles</option>
              <option value={4}>⭐⭐⭐⭐ 4 étoiles</option>
              <option value={5}>⭐⭐⭐⭐⭐ 5 étoiles</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '5px',
              color: '#2c3e50',
              fontWeight: 'bold'
            }}>
              Commentaire:
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              rows={4}
              placeholder="Partagez votre expérience avec ce cours..."
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #ddd',
                borderRadius: '5px',
                fontSize: '16px',
                fontFamily: 'inherit',
                resize: 'vertical',
                color: '#2c3e50',
                backgroundColor: 'white'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '12px 24px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
          >
            Publier la critique
          </button>
        </form>
      </div>

      <h2 style={{ marginTop: '40px', color: '#2c3e50' }}>
        Avis des étudiants ({reviews.length})
      </h2>

      {reviewsError && (
        <div style={{
          padding: '10px',
          marginTop: '10px',
          backgroundColor: '#fee',
          color: '#c33',
          borderRadius: '5px'
        }}>
          {reviewsError}
        </div>
      )}

      {reviews.length === 0 ? (
        <p style={{ color: '#999' }}>Aucun avis pour le moment</p>
      ) : (
        reviews.map(review => (
          <div key={review._id} style={{
            padding: '15px',
            marginTop: '15px',
            backgroundColor: 'white',
            borderRadius: '5px',
            border: '1px solid #ddd'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ color: '#f39c12', fontSize: '20px' }}>
                {'⭐'.repeat(review.rating)}
              </div>
              {review.user && (
                <span style={{ fontSize: '14px', color: '#999' }}>
                  Par {review.user.username}
                </span>
              )}
            </div>
            <p style={{ marginTop: '10px', color: '#2c3e50' }}>
              {review.comment}
            </p>
            {review.createdAt && (
              <p style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                {new Date(review.createdAt).toLocaleDateString('fr-FR')}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default CourseDetails;