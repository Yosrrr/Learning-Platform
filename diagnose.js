const mongoose = require('mongoose');
const User = require('./models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const diagnose = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB\n');

    // 1. Vérifier JWT_SECRET
    console.log('=== Configuration ===');
    console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Défini' : '❌ Manquant');
    console.log('JWT_SECRET value:', process.env.JWT_SECRET);
    console.log('');

    // 2. Lister tous les utilisateurs
    console.log('=== Utilisateurs dans la base ===');
    const users = await User.find().select('-password');
    console.log(`Nombre d'utilisateurs: ${users.length}\n`);
    
    if (users.length === 0) {
      console.log('❌ Aucun utilisateur trouvé !');
      console.log('Exécute d\'abord: node resetUser.js\n');
      process.exit(1);
    }

    users.forEach((user, index) => {
      console.log(`Utilisateur ${index + 1}:`);
      console.log(`   - ID: ${user._id}`);
      console.log(`   - Type ID: ${typeof user._id}`);
      console.log(`   - ID toString: ${user._id.toString()}`);
      console.log(`   - Username: ${user.username}`);
      console.log(`   - Email: ${user.email}`);
      console.log('');
    });

    // 3. Tester la création et vérification d'un token
    const testUser = users[0];
    console.log('=== Test de création de token ===');
    console.log('Utilisateur test:', testUser.username);
    
    // Créer un token comme dans authController
    const token = jwt.sign(
      { 
        id: testUser._id.toString(),
        username: testUser.username 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    console.log('Token créé:', token.substring(0, 50) + '...');
    console.log('');

    // 4. Décoder le token
    console.log('=== Décodage du token ===');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('ID dans le token:', decoded.id);
    console.log('Type ID décodé:', typeof decoded.id);
    console.log('Username dans le token:', decoded.username);
    console.log('');

    // 5. Chercher l'utilisateur avec l'ID du token
    console.log('=== Recherche de l\'utilisateur ===');
    console.log('Recherche avec l\'ID:', decoded.id);
    
    const foundUser = await User.findById(decoded.id).select('-password');
    
    if (foundUser) {
      console.log('✅ Utilisateur trouvé:');
      console.log('   - ID:', foundUser._id);
      console.log('   - Username:', foundUser.username);
      console.log('   - Email:', foundUser.email);
    } else {
      console.log('❌ Utilisateur NON trouvé !');
      console.log('');
      console.log('Test avec différentes méthodes:');
      
      // Test 1: Avec ObjectId
      const ObjectId = mongoose.Types.ObjectId;
      const test1 = await User.findById(new ObjectId(decoded.id));
      console.log('   - Avec new ObjectId():', test1 ? '✅ Trouvé' : '❌ Non trouvé');
      
      // Test 2: Avec string directement
      const test2 = await User.findById(decoded.id);
      console.log('   - Avec string directement:', test2 ? '✅ Trouvé' : '❌ Non trouvé');
      
      // Test 3: Avec findOne
      const test3 = await User.findOne({ _id: decoded.id });
      console.log('   - Avec findOne():', test3 ? '✅ Trouvé' : '❌ Non trouvé');
    }

    console.log('\n=== Diagnostic terminé ===\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

diagnose();