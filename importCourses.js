const mongoose = require('mongoose');
const Course = require('./models/Course');
const coursesData = require('./data/courses.json');
require('dotenv').config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    await Course.deleteMany({});
    await Course.insertMany(coursesData);
    
    console.log('✅ Données importées avec succès');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

importData();