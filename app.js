require('dotenv').config();
const express = require('express');
const DbConnection = require('./app/config/db');
const path = require('path');

const app = express();
DbConnection();

app.use(express.static('/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.set('view engine', 'ejs');
app.set('views','views');


const productRoute = require('./app/router/productRoute');
app.use('/api',productRoute);

const PORT = process.env.PORT || 4000;

app.listen(PORT,() =>{
    console.log(`server is running on port ${PORT}`);
});

