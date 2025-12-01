# 🎓 Learning Platform - Plateforme d'Apprentissage en Ligne

Une application web moderne de gestion de cours en ligne construite avec la stack MERN (MongoDB, Express.js, React, Node.js).

---

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Architecture du projet](#-architecture-du-projet)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [API Endpoints](#-api-endpoints)
- [Scripts disponibles](#-scripts-disponibles)
- [Méthodologie de développement](#-méthodologie-de-développement)
- [Structure des données](#-structure-des-données)
- [Sécurité](#-sécurité)
- [Dépannage](#-dépannage)

---

## ✨ Fonctionnalités

### Authentification
- ✅ Inscription des utilisateurs
- ✅ Connexion avec JWT (JSON Web Tokens)
- ✅ Protection des routes
- ✅ Gestion des sessions

### Gestion des cours
- ✅ Liste des cours avec pagination (10 cours par page)
- ✅ Recherche de cours (titre, description, instructeur)
- ✅ Détails des cours
- ✅ Inscription aux cours
- ✅ Affichage du nombre d'étudiants inscrits

### Système de critiques
- ✅ Ajouter une critique (note + commentaire)
- ✅ Voir les critiques d'un cours
- ✅ Gérer ses propres critiques
- ✅ Supprimer ses critiques
- ✅ Une critique par utilisateur par cours

### Profil utilisateur
- ✅ Voir son profil
- ✅ Modifier son profil (username, email, bio)
- ✅ Voir ses critiques

---

## 🛠 Technologies utilisées

### Backend
- **Node.js** - Environnement d'exécution JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **JWT** - Authentification par tokens
- **bcryptjs** - Hachage des mots de passe
- **CORS** - Gestion des requêtes cross-origin
- **dotenv** - Gestion des variables d'environnement

### Frontend
- **React** - Bibliothèque UI
- **Vite** - Build tool moderne
- **React Router** - Navigation
- **Axios** - Client HTTP
- **Context API** - Gestion d'état

---

## 📁 Architecture du projet

```
seance1/
├── backend/
│   ├── controllers/
│   │   ├── authController.js      # Logique d'authentification
│   │   ├── courseController.js    # Logique des cours
│   │   └── userController.js      # Logique utilisateur
│   ├── middleware/
│   │   └── authMiddleware.js      # Protection des routes
│   ├── models/
│   │   ├── User.js                # Schéma utilisateur
│   │   ├── Course.js              # Schéma cours
│   │   └── Review.js              # Schéma critique
│   ├── routes/
│   │   ├── authRoutes.js          # Routes d'authentification
│   │   ├── courseRoutes.js        # Routes des cours
│   │   └── userRoutes.js          # Routes utilisateur
│   ├── data/
│   │   └── courses.json           # Données de test
│   ├── server.js                  # Point d'entrée backend
│   ├── .env                       # Variables d'environnement
│   ├── resetUser.js               # Script de reset utilisateur
│   ├── diagnose.js                # Script de diagnostic
│   └── importCourses.js           # Script d'import de cours
│
├── front-end/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js           # Configuration Axios
│   │   ├── components/
│   │   │   └── Navbar.jsx         # Barre de navigation
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Contexte d'authentification
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Page d'accueil
│   │   │   ├── Login.jsx          # Page de connexion
│   │   │   ├── Register.jsx       # Page d'inscription
│   │   │   ├── Courses.jsx        # Liste des cours
│   │   │   ├── CourseDetails.jsx  # Détails d'un cours
│   │   │   ├── Profile.jsx        # Profil utilisateur
│   │   │   └── MyReviews.jsx      # Mes critiques
│   │   ├── App.jsx                # Composant principal
│   │   └── main.jsx               # Point d'entrée React
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── package.json
└── README.md
```

---

## 🚀 Installation

### Prérequis
- Node.js (v14 ou supérieur)
- MongoDB (v4.4 ou supérieur)
- npm ou yarn

### Étapes d'installation

**1. Cloner le projet**
```bash
git clone <url-du-repo>
cd seance1
```

**2. Installer les dépendances backend**
```bash
npm install
```

**3. Installer les dépendances frontend**
```bash
cd front-end
npm install
cd ..
```

**4. Configurer MongoDB**

Assure-toi que MongoDB est installé et en cours d'exécution :
```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
```

---

## ⚙️ Configuration

### 1. Créer le fichier .env à la racine du projet

```env
MONGODB_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=votre_secret_jwt_super_securise_123456
PORT=3000
```

### 2. Importer les données de test (optionnel)

```bash
# Créer un utilisateur de test
node resetUser.js

# Importer des cours d'exemple
node importCourses.js
```

---

## 🎯 Utilisation

### Démarrer le backend
```bash
node server.js
```
Le serveur démarre sur `http://localhost:3000`

### Démarrer le frontend
```bash
cd front-end
npm run dev
```
L'application démarre sur `http://localhost:5173`

### Identifiants de test
- **Email:** test@test.com
- **Mot de passe:** 123456

---

## 🔌 API Endpoints

### Authentification (`/api/auth`)
| Méthode | Endpoint | Description | Authentification |
|---------|----------|-------------|------------------|
| POST | `/register` | Inscription | Non |
| POST | `/login` | Connexion | Non |

### Cours (`/api/courses`)
| Méthode | Endpoint | Description | Authentification |
|---------|----------|-------------|------------------|
| GET | `/` | Liste des cours (pagination + recherche) | Non |
| GET | `/:id` | Détails d'un cours | Non |
| POST | `/` | Créer un cours | Oui |
| POST | `/:id/enroll` | S'inscrire à un cours | Oui |
| GET | `/:id/reviews` | Reviews d'un cours | Non |
| POST | `/:id/reviews` | Ajouter une review | Oui |

### Utilisateur (`/api/users`)
| Méthode | Endpoint | Description | Authentification |
|---------|----------|-------------|------------------|
| GET | `/profile` | Voir son profil | Oui |
| PUT | `/profile` | Modifier son profil | Oui |
| GET | `/my-reviews` | Ses critiques | Oui |
| DELETE | `/reviews/:reviewId` | Supprimer une critique | Oui |

---

## 📜 Scripts disponibles

### Scripts backend
```bash
# Démarrer le serveur
node server.js

# Réinitialiser l'utilisateur de test
node resetUser.js

# Importer les cours d'exemple
node importCourses.js

# Diagnostiquer les problèmes d'authentification
node diagnose.js
```

### Scripts frontend
```bash
# Démarrer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Preview du build de production
npm run preview
```

---

## 🔄 Méthodologie de développement

### 1. Architecture MVC (Model-View-Controller)
- **Models** : Schémas Mongoose pour User, Course, Review
- **Views** : Composants React (Pages + Components)
- **Controllers** : Logique métier dans les controllers

### 2. RESTful API
- Utilisation des verbes HTTP appropriés (GET, POST, PUT, DELETE)
- Codes de statut HTTP standards
- Endpoints cohérents et prévisibles

### 3. Authentification JWT
```javascript
// Flow d'authentification
1. Login/Register → Génération du JWT
2. Stockage du token dans localStorage
3. Ajout automatique du token dans les headers (Axios interceptor)
4. Vérification du token côté serveur (middleware protect)
```

### 4. Gestion d'état
- **Context API** pour l'authentification globale
- **useState** pour l'état local des composants
- **useEffect** pour les effets de bord (fetch data)

### 5. Pagination et recherche
```javascript
// Exemple de requête avec pagination
GET /api/courses?page=2&limit=10&search=javascript

// Réponse
{
  courses: [...],
  currentPage: 2,
  totalPages: 5,
  totalCourses: 50
}
```

---

## 💾 Structure des données

### User (Utilisateur)
```javascript
{
  username: String (unique, requis),
  email: String (unique, requis),
  password: String (requis, hashé),
  bio: String (optionnel),
  createdAt: Date,
  updatedAt: Date
}
```

### Course (Cours)
```javascript
{
  title: String (requis),
  description: String (requis),
  instructor: String (requis),
  students: [ObjectId] (références User),
  duration: String (optionnel),
  level: String (enum: Débutant, Intermédiaire, Avancé),
  createdAt: Date,
  updatedAt: Date
}
```

### Review (Critique)
```javascript
{
  course: ObjectId (référence Course, requis),
  user: ObjectId (référence User, requis),
  rating: Number (1-5, requis),
  comment: String (requis),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Sécurité

### Implémentations de sécurité

1. **Hachage des mots de passe**
   - bcryptjs avec salt rounds = 10
   - Jamais de stockage en clair

2. **JWT (JSON Web Tokens)**
   - Expiration : 7 jours
   - Secret stocké dans .env
   - Vérification côté serveur

3. **CORS**
   - Configuration pour autoriser uniquement le frontend
   - Credentials activés

4. **Validation des données**
   - Validation Mongoose côté serveur
   - Validation HTML5 côté client

5. **Protection des routes**
   - Middleware `protect` pour les routes authentifiées
   - Vérification de l'ownership pour les opérations sensibles

---

## 🐛 Dépannage

### Problème : "Utilisateur non trouvé"

**Solution :**
```bash
# 1. Reset l'utilisateur
node resetUser.js

# 2. Diagnostic
node diagnose.js

# 3. Dans le navigateur :
# - Déconnexion
# - Supprimer localStorage (F12 → Application → Local Storage)
# - Se reconnecter
```

### Problème : "Cannot connect to MongoDB"

**Solution :**
```bash
# Vérifier que MongoDB est lancé
mongod

# Ou sur Linux/Mac
sudo systemctl status mongod
sudo systemctl start mongod
```

### Problème : "CORS Error"

**Solution :**
Vérifier dans `server.js` :
```javascript
app.use(cors({
  origin: 'http://localhost:5173', // URL du frontend
  credentials: true
}));
```

### Problème : "Token invalide"

**Solution :**
- Vérifier que `JWT_SECRET` est identique dans `.env` et ne contient pas d'espaces
- Supprimer le localStorage et se reconnecter

---

## 📝 Bonnes pratiques suivies

✅ Séparation des préoccupations (MVC)  
✅ Code modulaire et réutilisable  
✅ Gestion d'erreurs robuste  
✅ Logging pour le debugging  
✅ Validation des données  
✅ Sécurité (JWT, bcrypt, CORS)  
✅ Code commenté et documenté  
✅ Pagination pour les performances  
✅ Responsive design  
✅ UX cohérente  

---

## 📄 Licence

Ce projet est à usage éducatif.

---

## 👥 Auteur

Développé dans le cadre du cours MERN Stack - 5ème année

---

## 🔮 Évolutions futures possibles

- [ ] Upload d'images pour les cours
- [ ] Système de notifications
- [ ] Chat en temps réel
- [ ] Vidéos de cours
- [ ] Certificats de complétion
- [ ] Système de paiement
- [ ] Dashboard administrateur
- [ ] Analytics et statistiques
- [ ] Tests unitaires et E2E
- [ ] Déploiement (Heroku, Vercel, etc.)

---

**🚀 Bon développement !**