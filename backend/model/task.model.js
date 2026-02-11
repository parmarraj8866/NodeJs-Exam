const mongoose = require("mongoose")

const TaskSchema = new mongoose.Schema({
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    task_name: {
        type: String,
        required: [true, "Task name is required!"],
        trim: true
    },
    task_date: {
        // type: Date,
        type: String,
        required: [true, "Task date is required!"]
    },
    task_desc: {
        type: String
    }
},
    { timestamps: true }
)

const Task = mongoose.model("Task", TaskSchema)
module.exports = Task