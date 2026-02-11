const { addTask, ViewTask, TrashTask, UpdateTask } = require("../controller/task.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, addTask)
router.get("/", verifyUser, ViewTask)
router.delete("/:id", verifyUser, TrashTask)
router.put("/:id", verifyUser, UpdateTask)


module.exports = router