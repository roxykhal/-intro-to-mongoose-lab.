const mongoose = require('mongoose');

//build customer schema using this object as its structure
const customerSchema = new mongoose.Schema({
    name: String,
    age:  Number


});

//Create the model

const Customer = mongoose.model('Customer', customerSchema);

//export the model

module.exports = Customer;