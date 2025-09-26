const mongoose = require("mongoose");
const uri = "mongodb+srv://root:root@mern-admin-master.skoiq.mongodb.net/inventory-management-mern?retryWrites=true&w=majority";


function main() {
    mongoose.connect(uri).then(() => {
        console.log("Succesfull")
    
    }).catch((err) => {
        console.log("Error: ", err)
    })
}

module.exports = { main };