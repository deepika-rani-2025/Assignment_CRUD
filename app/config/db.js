require('dotenv').config();
const mongoose = require('mongoose');

const DbConnection = async () => {
    try{
        mongoose.connect(process.env.MONGODB_URI)
        console.log('database connected successfully');
    } catch (error) {
        console.error('database connection failed:', error);
    }
};

module.exports = DbConnection;