const Course = require('../models/Course');
const Review = require('../models/Review');

// Récupérer tous les cours avec pagination et recherche
const getAllCourses = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';

    const searchFilter = search
      ? {
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { instructor: { $regex: search, $options: 'i' } }
          ]
        }
      : {};

    const courses = await Course.find(searchFilter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Course.countDocuments(searchFilter);

    res.json({
      courses,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalCourses: total,
      searchTerm: search
    });
  } catch (error) {
    console.error('Erreur getAllCourses:', error);
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un cours par ID
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('students', 'username email');
    
    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    res.json(course);
  } catch (error) {
    console.error('Erreur getCourseById:', error);
    res.status(500).json({ message: error.message });
  }
};

// Créer un nouveau cours
const createCourse = async (req, res) => {
  try {
    const { title, description, instructor, duration, level } = req.body;

    const course = await Course.create({
      title,
      description,
      instructor,
      duration,
      level
    });

    res.status(201).json(course);
  } catch (error) {
    console.error('Erreur createCourse:', error);
    res.status(500).json({ message: error.message });
  }
};

// Inscription à un cours
const enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    // Vérifier si l'utilisateur est déjà inscrit
    if (course.students.includes(req.user.id)) {
      return res.status(400).json({ message: 'Vous êtes déjà inscrit à ce cours' });
    }

    course.students.push(req.user.id);
    await course.save();

    res.json({ message: 'Inscription réussie', course });
  } catch (error) {
    console.error('Erreur enrollCourse:', error);
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les reviews d'un cours
const getCourseReviews = async (req, res) => {
  try {
    console.log('Récupération des reviews pour le cours:', req.params.id);
    
    const reviews = await Review.find({ course: req.params.id })
      .populate('user', 'username')
      .sort({ createdAt: -1 });

    console.log('Reviews trouvées:', reviews.length);
    
    res.json(reviews);
  } catch (error) {
    console.error('Erreur getCourseReviews:', error);
    res.status(500).json({ message: error.message });
  }
};

// Ajouter une review à un cours
const addCourseReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    console.log('Ajout review - Course ID:', req.params.id);
    console.log('Ajout review - User ID:', req.user.id);
    console.log('Ajout review - Rating:', rating);
    console.log('Ajout review - Comment:', comment);

    // Vérifier si le cours existe
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    // Vérifier si l'utilisateur a déjà laissé une review pour ce cours
    const existingReview = await Review.findOne({
      course: req.params.id,
      user: req.user.id
    });

    if (existingReview) {
      return res.status(400).json({ message: 'Vous avez déjà laissé une critique pour ce cours' });
    }

    const review = await Review.create({
      course: req.params.id,
      user: req.user.id,
      rating,
      comment
    });

    // Populer l'utilisateur pour la réponse
    await review.populate('user', 'username');

    console.log('Review créée:', review);

    res.status(201).json(review);
  } catch (error) {
    console.error('Erreur addCourseReview:', error);
    res.status(500).json({ message: error.message });
  }
};

// Ajouter cette fonction à la fin
const seedCourses = async (req, res) => {
  try {
    const courses = [
      {
        title: "Introduction à JavaScript",
        description: "Apprenez les bases de JavaScript, le langage de programmation le plus populaire pour le développement web.",
        instructor: "Marie Dupont",
        duration: "10 heures",
        level: "Débutant"
      },
      {
        title: "React.js - De Zéro à Héros",
        description: "Maîtrisez React.js et créez des applications web modernes et performantes.",
        instructor: "Pierre Martin",
        duration: "20 heures",
        level: "Intermédiaire"
      },
      // ... ajouter plus de cours ici
    ];

    await Course.deleteMany({}); // Supprimer les cours existants
    const createdCourses = await Course.insertMany(courses);

    res.json({
      message: 'Cours d\'exemple ajoutés avec succès',
      count: createdCourses.length,
      courses: createdCourses
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  enrollCourse,
  getCourseReviews,
  addCourseReview,
  seedCourses  // Ajouter ici
};