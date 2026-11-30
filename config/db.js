// gets the mongodb connection string from the .env file
// so the password isnt in the code or on github
module.exports = {
    "URI": process.env.MONGO_URI
};
