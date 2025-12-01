const User = require('../models/User');
const Review = require('../models/Review');

// Contrôleur pour la route de test (anciennement GET /api/test)
const testApi = (req, res) => {
  res.status(200).json({ message: 'Le test depuis le controleur a fonctionné !', success: true });
};

// Récupérer tous les utilisateurs
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs.", error: error.message });
  }
};

// Créer un nouvel utilisateur
const createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "Utilisateur créé avec succès !", user });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création de l'utilisateur.", error: error.message });
  }
};

// Mettre à jour un utilisateur
const updateUser = async (req, res) => {
  try {
    const { username, email, bio, website } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, bio, website },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer le profil de l'utilisateur connecté
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json(user);
  } catch (error) {
    console.error('Erreur getProfile:', error);
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour le profil
const updateProfile = async (req, res) => {
  try {
    const { username, email, bio } = req.body;

    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier si l'email existe déjà pour un autre utilisateur
    if (email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: 'Cet email est déjà utilisé' });
      }
    }

    // Vérifier si le username existe déjà pour un autre utilisateur
    if (username !== user.username) {
      const usernameExists = await User.findOne({ username });
      if (usernameExists) {
        return res.status(400).json({ message: 'Ce nom d\'utilisateur est déjà utilisé' });
      }
    }

    user.username = username || user.username;
    user.email = email || user.email;
    user.bio = bio || user.bio;

    await user.save();

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      bio: user.bio
    });
  } catch (error) {
    console.error('Erreur updateProfile:', error);
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les critiques de l'utilisateur connecté
const getMyReviews = async (req, res) => {
  try {
    console.log('Récupération des critiques pour l\'utilisateur:', req.user.id);
    
    const reviews = await Review.find({ user: req.user.id })
      .populate('course', 'title description instructor')
      .sort({ createdAt: -1 });

    console.log('Critiques trouvées:', reviews.length);
    
    res.json(reviews);
  } catch (error) {
    console.error('Erreur getMyReviews:', error);
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une critique
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({ message: 'Critique non trouvée' });
    }

    // Vérifier que l'utilisateur est bien le propriétaire de la critique
    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    await Review.findByIdAndDelete(req.params.reviewId);

    res.json({ message: 'Critique supprimée avec succès' });
  } catch (error) {
    console.error('Erreur deleteReview:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  testApi,
  getAllUsers,
  createUser,
  updateUser,
  getProfile,
  updateProfile,
  getMyReviews,
  deleteReview
};
