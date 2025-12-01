const mongoose = require('mongoose');
const articleSchema =new mongoose.Schema({
  title:{
    type: String,
    required: [true, 'Le titre est requis'],
    trim: true,
  },
  content: {
type: String,
required: [true, 'Le contenu est requis'],

  },
  author:{
    type: String,
    default: 'Anonyme',
  },
  createdAt: {  
    type: Date,
    default: Date.now,
  }
});
module.exports = mongoose.model('Article', articleSchema) ;