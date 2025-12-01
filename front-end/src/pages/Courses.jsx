import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    loadCourses(currentPage, searchTerm);
  }, [currentPage, searchTerm]);

  const loadCourses = (page, search) => {
    setLoading(true);
    const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
    api.get(`/courses?page=${page}&limit=10${searchParam}`)
      .then(res => {
        setCourses(res.data.courses);
        setCurrentPage(res.data.currentPage);
        setTotalPages(res.data.totalPages);
        setTotalCourses(res.data.totalCourses);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchTerm('');
    setCurrentPage(1);
  };

  if (loading && courses.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#2c3e50' }}>
        Chargement...
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <h1 style={{ color: '#2c3e50' }}>Liste des Cours</h1>
        <span style={{ color: '#666', fontSize: '16px' }}>
          {totalCourses} cours {searchTerm ? 'trouvé(s)' : 'au total'}
        </span>
      </div>

      {/* Barre de recherche */}
      <form onSubmit={handleSearch} style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '30px',
        flexWrap: 'wrap'
      }}>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Rechercher un cours par titre, description ou instructeur..."
          style={{
            flex: 1,
            minWidth: '300px',
            padding: '12px 20px',
            color: '#2c3e50',
            backgroundColor: 'white',
            border: '2px solid #ddd',
            borderRadius: '5px',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3498db'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
        <button
          type="submit"
          style={{
            padding: '12px 30px',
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
          🔍 Rechercher
        </button>
        {searchTerm && (
          <button
            type="button"
            onClick={handleClearSearch}
            style={{
              padding: '12px 30px',
              backgroundColor: '#95a5a6',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#7f8c8d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#95a5a6'}
          >
            ✖ Effacer
          </button>
        )}
      </form>

      {/* Message si aucun résultat */}
      {courses.length === 0 && !loading ? (
        <div style={{
          textAlign: 'center',
          padding: '50px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          marginTop: '20px'
        }}>
          <h3 style={{ color: '#666' }}>Aucun cours trouvé</h3>
          {searchTerm && (
            <p style={{ color: '#999', marginTop: '10px' }}>
              Essayez avec d'autres mots-clés
            </p>
          )}
        </div>
      ) : (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {courses.map(course => (
              <div key={course._id} style={{
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '10px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
              }}>
                <h3 style={{ color: '#2c3e50' }}>{course.title}</h3>
                <p style={{ color: '#666', marginTop: '10px' }}>
                  {course.description.substring(0, 100)}...
                </p>
                <p style={{ marginTop: '10px', fontWeight: 'bold', color: '#2c3e50' }}>
                  Instructeur: {course.instructor}
                </p>
                <p style={{ color: '#3498db', marginTop: '5px' }}>
                  {course.students?.length || 0} étudiants inscrits
                </p>

                <Link
                  to={`/courses/${course._id}`}
                  style={{
                    display: 'inline-block',
                    marginTop: '15px',
                    padding: '10px 20px',
                    backgroundColor: '#3498db',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '5px',
                    fontWeight: 'bold',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
                >
                  Voir détails
                </Link>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              marginTop: '40px',
              marginBottom: '20px'
            }}>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                  padding: '10px 20px',
                  backgroundColor: currentPage === 1 ? '#ccc' : '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                Précédent
              </button>

              <div style={{ display: 'flex', gap: '5px' }}>
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 2 && pageNumber <= currentPage + 2)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => handlePageChange(pageNumber)}
                        style={{
                          padding: '10px 15px',
                          backgroundColor: currentPage === pageNumber ? '#2c3e50' : '#3498db',
                          color: 'white',
                          border: 'none',
                          borderRadius: '5px',
                          cursor: 'pointer',
                          fontSize: '16px',
                          fontWeight: currentPage === pageNumber ? 'bold' : 'normal'
                        }}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (
                    pageNumber === currentPage - 3 ||
                    pageNumber === currentPage + 3
                  ) {
                    return (
                      <span key={pageNumber} style={{ padding: '10px 5px', color: '#2c3e50' }}>
                        ...
                      </span>
                    );
                  }
                  return null;
                })}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                  padding: '10px 20px',
                  backgroundColor: currentPage === totalPages ? '#ccc' : '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                Suivant
              </button>
            </div>
          )}

          <div style={{ textAlign: 'center', color: '#666', marginTop: '10px' }}>
            Page {currentPage} sur {totalPages}
          </div>
        </>
      )}
    </div>
  );
}

export default Courses;