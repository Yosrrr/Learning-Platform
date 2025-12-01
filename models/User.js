const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Le nom d\'utilisateur est requis'],
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Le mot de passe est requis']
  },
  bio: {
    type: String,
    default: '',
    maxlength: 500
  },
  website: {
    type: String,
    default: ''
  }
});

module.exports = mongoose.model('User', userSchema);