const { default: mongoose } = require("mongoose");

exports.dbConfig = mongoose.connect("mongodb+srv://56utkarshpatel:UM1985@cluster0.2qvlpp6.mongodb.net")

    .then(() => {
        console.log("connect MongoDB")
    })
    .catch((err) => {
        console.log(`err : ${err}`)
    })