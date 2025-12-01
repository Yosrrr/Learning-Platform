const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    let token;

    // Vérifier si le header Authorization existe
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
      
      console.log('=== Middleware Auth ===');
      console.log('Token reçu:', token.substring(0, 30) + '...');

      // Vérifier et décoder le token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('Token décodé - User ID:', decoded.id);

      // Récupérer l'utilisateur depuis la base de données
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        console.error('❌ Utilisateur non trouvé dans la BD pour l\'ID:', decoded.id);
        return res.status(401).json({ message: 'Utilisateur non trouvé' });
      }

      console.log('✅ Utilisateur authentifié:', req.user.username, '(ID:', req.user._id, ')');
      next();
    } else {
      console.log('❌ Aucun token Bearer trouvé');
      return res.status(401).json({ message: 'Non autorisé - Aucun token fourni' });
    }
  } catch (error) {
    console.error('❌ Erreur d\'authentification:', error.message);
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Token invalide' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expiré' });
    }
    return res.status(401).json({ message: 'Non autorisé' });
  }
};

module.exports = { protect };