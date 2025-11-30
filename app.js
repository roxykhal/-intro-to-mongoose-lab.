const mongoose = require('mongoose');
const prompt = require('prompt-sync')();
//will load environment variables with config 
const dotenv = require('dotenv').config();
const Customer = require('./models/customer');

const connect = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Welcome!');

};


//View Customers (Read) - Always start with read so we can see what is in the database. 

async function viewCustomers() {
    const customers = await Customer.find();
    console.log('Below is a list of all customers', customers);

    if(customers.length === 0) {
        console.log('No customers found');
        return;
    }
   
    for(let i = 0; i < customers.length; i++) {
        //take the customer at current position in the array and store it in a variable called customer, so that we don't have to do custmers[i].name
        let customer = customers[i];
        console.log(`Name: ${customer.name}, Age: ${customer.age}`);
        }
    }

//Create customers

async function createCustomers() {
    const name = prompt('What is your name? ');
    const age = prompt('What is your age? ');
    //Customer is the Mongoose model (tool that talks to MongoDb) - this means create a new doc in the customers collection
    //In the {} you pass the data you want mongoDB to store
    const newCustomer = await Customer.create({ name, age });
    console.log('Created:', newCustomer);
}

async function updateCustomer() {

    await viewCustomers();
    const id = prompt('Copy and paste the id of the customer you would like to update here: ');
    const newName = prompt('What is the users new name? ');
    const newAge = prompt('What is the users new age ?');

    //id is outside of the update object because it identifies which document to update
    //name and age are inside, because those are the fields we are changing
    await Customer.findByIdAndUpdate(id,{ name : newName, age: newAge });
}

async function deleteCustomer() {
    await viewCustomers();
    const id = prompt('Which customer would you like to delete?');
    await Customer.findByIdAndDelete(id);
    console.log('Customer deleted');

}


async function start() {
    await connect();
    //Test one function at a time: 

    // await createCustomers();
    // //await viewCustomers();
    // //await updateCustomer();
    // //await deleteCustomer();
    await mainMenu();

    await mongoose.connection.close();
    process.exit();
};

async function mainMenu () {

    console.log(`
    1. Create a customer
    2. View all customers
    3. Update a customer
    4. Delete a customer
    5. Quit
    `);


    const choice = prompt('What would you like to do?');

    if(choice === '1') {
        await createCustomers();
    } else if (choice === '2') {
        await viewCustomers();
    } else if (choice === '3') {
        await updateCustomer();
    } else if (choice === '4') {
       await deleteCustomer();
    } else if (choice === '5') {
        console.log('Exiting...');
    };

    if (choice !== '5') {
    await mainMenu();
}

}

//mainMenu();
start();
