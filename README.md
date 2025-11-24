# 🏡 Wanderlust - Airbnb Clone

A full-stack web application for listing and booking vacation rentals, built with modern web technologies. Users can browse listings, create their own, leave reviews, and manage their bookings.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [API Routes](#api-routes)
- [Database Schema](#database-schema)
- [Key Features Explained](#key-features-explained)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### User Management
- User authentication with Passport.js (local strategy)
- Secure password hashing with bcrypt
- User registration and login
- Session management with MongoDB
- User profile management

### Listings
- Create, read, update, delete (CRUD) listings
- Category-based filtering (Beach, Mountain, City, etc.)
- Image upload to Cloudinary
- Geocoding for location mapping with Leaflet.js
- Advanced search functionality
- Search by title, location, country, description
- Filter by category
- Relevance-based ranking

### Reviews & Ratings
- Add reviews and ratings to listings
- View all reviews for a listing
- Delete own reviews
- Review author tracking

### Map Integration
- Interactive map display using Leaflet.js
- GeoJSON support for location visualization
- Location-based listing search

### Search & Discovery
- Full-text search across multiple fields
- Category filtering
- Combined search + filter functionality
- Result ranking by relevance

---

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Passport.js** - Authentication middleware
- **express-session** - Session management
- **connect-mongo** - MongoDB session store

### Frontend
- **EJS** - Server-side templating engine
- **Bootstrap 5** - CSS framework
- **Leaflet.js** - Interactive mapping library
- **Font Awesome** - Icon library

### Additional Libraries
- **Joi** - Data validation
- **Multer** - File upload handling
- **Cloudinary** - Image storage and CDN
- **node-geocoder** - Geocoding service
- **method-override** - HTTP method override middleware
- **connect-flash** - Flash messages
- **dotenv** - Environment variable management

### Development Tools
- **Nodemon** - Auto-reload during development
- **npm** - Package manager

---

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (for image storage)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/wanderlust.git
   cd wanderlust
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** (see [Environment Variables](#environment-variables))

5. **Start the application**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

6. **Open browser**
   ```
   http://localhost:3000/listings
   ```

---

## 🔐 Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Database
ATLAS_URL=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0

# Cloudinary (Image Storage)
CLOUD_NAME=your_cloud_name
CLOUD_API_KEY=your_api_key
CLOUD_API_KEY_SECRET=your_api_secret

# Session
SESSION_SECRET=your_super_secret_key_minimum_32_characters

# Node Environment
NODE_ENV=development
```

### Getting API Keys

**MongoDB Atlas:**
1. Create account at [mongodb.com](https://www.mongodb.com)
2. Create a cluster
3. Get connection string

**Cloudinary:**
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get API key and secret from dashboard

---

## 📁 Project Structure

```
wanderlust/
├── controllers/          # Route handlers
│   ├── listings.js      # Listing CRUD operations
│   ├── reviews.js       # Review management
│   └── users.js         # User authentication
├── models/              # MongoDB schemas
│   ├── listing.js       # Listing model
│   ├── review.js        # Review model
│   └── user.js          # User model
├── routes/              # Express routes
│   ├── listing.js       # Listing routes
│   ├── review.js        # Review routes
│   └── user.js          # User routes
├── views/               # EJS templates
│   ├── layouts/         # Base templates
│   ├── listings/        # Listing pages
│   ├── users/           # Auth pages
│   └── includes/        # Shared components
├── public/              # Static files
│   ├── css/             # Stylesheets
│   ├── js/              # Client-side scripts
│   └── rating.css       # Rating styles
├── utils/               # Utility functions
│   ├── wrapAsync.js     # Async error wrapper
│   ├── ExpressError.js  # Custom error class
│   └── geocoder.js      # Geocoding utility
├── init/                # Database initialization
│   ├── data.js          # Sample data (29 listings)
│   └── index.js         # Seed script
├── middleware.js        # Custom middleware
├── schema.js            # Joi validation schemas
├── cloudconfig.js       # Cloudinary configuration
├── app.js               # Express app setup
├── package.json         # Dependencies
└── .env                 # Environment variables (not committed)
```

---

## 🚀 Usage

### Starting the Application

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

### Initializing Sample Data

To seed the database with 29 sample listings:
```bash
node init/index.js
```

### Creating a New User

1. Navigate to `/signup`
2. Enter email, username, and password
3. Click "Sign Up"
4. Automatically logged in after registration

### Creating a Listing

1. Log in to your account
2. Click "Add New Listing"
3. Fill in details (title, description, price, location, country, category)
4. Upload an image
5. Click "Create"

### Adding a Review

1. View a listing
2. Scroll to "Add Review" section
3. Enter rating (1-5 stars) and comment
4. Click "Submit Review"

### Searching Listings

1. On home page, enter search term in search bar
2. Optionally select a category filter
3. Click "Search"
4. Results sorted by relevance

---

## 🔗 API Routes

### Listings
- `GET /listings` - All listings
- `GET /listings/new` - New listing form
- `POST /listings` - Create listing
- `GET /listings/:id` - Show listing details
- `GET /listings/:id/edit` - Edit form
- `PUT /listings/:id` - Update listing
- `DELETE /listings/:id` - Delete listing
- `GET /listings/search` - Search listings

### Reviews
- `POST /listings/:id/reviews` - Create review
- `DELETE /listings/:id/reviews/:reviewId` - Delete review

### Users
- `GET /signup` - Signup form
- `POST /signup` - Register user
- `GET /login` - Login form
- `POST /login` - Authenticate user
- `GET /logout` - Logout user

---

## 📊 Database Schema

### User
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed),
  createdAt: Date
}
```

### Listing
```javascript
{
  title: String (required),
  des: String (description, required),
  img: {
    url: String,
    filename: String
  },
  price: Number (required),
  location: String (required),
  country: String (required),
  category: String (enum: Beach, Mountain, City, etc.),
  geometry: {
    type: Point,
    coordinates: [longitude, latitude]
  },
  reviews: [ObjectId] (references),
  owner: ObjectId (references User),
  createdAt: Date
}
```

### Review
```javascript
{
  rating: Number (1-5),
  comment: String,
  author: ObjectId (references User),
  listing: ObjectId (references Listing),
  createdAt: Date
}
```

---

## 🎯 Key Features Explained

### Authentication
- Uses Passport.js with LocalStrategy
- Passwords hashed with bcrypt
- Sessions stored in MongoDB
- Protected routes with middleware

### Image Upload
- Multer handles file uploads
- Cloudinary stores images
- CDN for fast delivery
- Responsive image sizing

### Geocoding
- node-geocoder converts locations to coordinates
- GeoJSON points stored in database
- Leaflet maps display locations
- Used for location-based search

### Search Algorithm
- Searches 4 fields: title, description, location, country
- Relevance scoring system:
  - Title match: +100 points
  - Location match: +80 points
  - Country match: +60 points
  - Description match: +40 points
- Results sorted by relevance score

### Validation
- Frontend: HTML5 validation
- Backend: Joi schema validation
- Database: Mongoose schema validation
- Three-layer validation for security

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Database Connection Error
- Verify MongoDB Atlas URL in .env
- Check IP whitelist in MongoDB Atlas
- Ensure network connection is stable

### Image Upload Issues
- Verify Cloudinary credentials
- Check file size limits
- Ensure proper CORS configuration

### Session Not Persisting
- Check MongoDB connection
- Verify connect-mongo is installed
- Clear browser cookies

---

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 👥 Author

Created Wanderlust as a full-stack learning project demonstrating:
- MERN-like architecture with Node.js
- RESTful API design
- Database modeling with MongoDB
- User authentication and authorization
- File handling and cloud storage
- Geolocation services
- Search and filtering

---

## 🙏 Acknowledgments

- Express.js documentation
- MongoDB best practices
- Passport.js authentication guide
- Cloudinary API
- Leaflet.js mapping library
- Bootstrap framework

---

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the maintainer.

**Happy Wandering! 🌍**