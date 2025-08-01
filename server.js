// // index.js
// const express = require('express');
// const pool = require('./db');

// const app = express();
// app.use(express.json());

// // Test route
// app.get('/', (req, res) => {
//   res.send('My name is Umair I am from !');
// });

// // Start server
// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000');
// });


const express = require('express');
const app = express();
app.use(express.json());

const db = require('./models');

// Sync DB
db.sequelize.sync({ force: false }) // set to true to drop and recreate tables
  .then(() => console.log('Database synced!'))
  .catch(err => console.error('Failed to sync DB:', err));


// Import routes
const userRoutes = require('./routes/user.routes');
const subjectRoutes = require('./routes/subject.routes');
const categoryRoutes = require('./routes/category.routes'); 
const productRoutes = require('./routes/product.routes'); 
const orderRoutes = require('./routes/order.routes'); 

// Routes
app.get('/', (req, res) => {
  res.send('Sequelize + PostgreSQL is working!');
});

// Use routes
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);


// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
