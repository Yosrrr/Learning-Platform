const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const resetUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Supprimer TOUS les utilisateurs
    const deleteResult = await User.deleteMany({});
    console.log(`🗑️  ${deleteResult.deletedCount} utilisateur(s) supprimé(s)`);

    // Créer un nouvel utilisateur
    const hashedPassword = await bcrypt.hash('123456', 10);
    const newUser = await User.create({
      username: 'testuser',
      email: 'test@test.com',
      password: hashedPassword
    });

    console.log('\n✅ Nouvel utilisateur créé:');
    console.log('   - ID:', newUser._id);
    console.log('   - ID (string):', newUser._id.toString());
    console.log('   - Username:', newUser.username);
    console.log('   - Email:', newUser.email);
    console.log('\n📧 Identifiants de connexion:');
    console.log('   - Email: test@test.com');
    console.log('   - Mot de passe: 123456');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

resetUser();