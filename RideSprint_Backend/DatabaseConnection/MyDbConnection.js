const { default: mongoose } = require("mongoose");

const ConnectionString = "mongodb://localhost:27017/MyDataBase25032026";

const MyCon = async ()=>{
    await mongoose.connect(ConnectionString)
    .then(console.log("Successfully conect Databace."))
    // .catch(console.log("Database not Connected."))
};

module.exports = MyCon;