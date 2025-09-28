require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const anniversaireRoutes = require('./routes/anniversaireRoute');
const adminRoutes = require('./routes/adminRoute');

const app = express();
const port = 3003;

//middlewares
app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/anniversaire', anniversaireRoutes);
app.use('/admin', adminRoutes);


app.get('/', (req, res) => {
    res.send('Hello World!');
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB API');
})
.catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});



app.listen (port, () => {
    console.log(`Serveur online at http://localhost:${port}`);
});
