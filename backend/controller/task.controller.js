const Task = require("../model/task.model")

exports.addTask = async (req, res) => {
    try {
        const { category, task_name, task_date, task_desc } = req.body

        await Task.create({ category, task_name, task_date, task_desc })

            .then(() => {
                res.json({
                    success: true,
                    message: "Task Added Successfully"
                })
            })
            .catch((err) => {
                res.json({
                    success: false,
                    message: err.message || "Task Added Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Task Added Failed"
        })

    }
}


exports.ViewTask = async (req, res) => {
    try {

        await Task.find().populate("category")

            .then((records) => {
                res.json({
                    success: true,
                    records
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Task not found"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Task not found"
        })

    }
}


exports.TrashTask = async (req, res) => {
    try {

        const { id } = req.params
        await Task.findByIdAndDelete(id)

            .then(() => {
                res.json({
                    success: true,
                    message: "Task Deleted Successfully"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Task Deleted Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Task Deleted Failed"
        })

    }
}

exports.UpdateTask = async (req, res) => {
    try {

        const { id } = req.params
        const { category, task_name, task_date, task_desc } = req.body
        await Task.findByIdAndUpdate(id, { category, task_name, task_date, task_desc })

            .then(() => {
                res.json({
                    success: true,
                    message: "Task Updated Successfully"
                })
            })
            .catch((err) => {
                res.json({
                    success: false,
                    message: err.message || "Task Updated Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Task Updated Failed"
        })

    }
}