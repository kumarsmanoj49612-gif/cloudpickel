const express = require("express");
const {registerStudent,loginStudent,updateStudent,deleteStudent,getAllStudents,getStudentById} = require("../controllers/studentController");
const protect = require("../middleware/protect")

const router = express.Router();

router.get("/register", registerStudent);
router.post("/login", loginStudent);
router.put("/:id/update",protect, updateStudent);
router.delete("/:id/delete",protect, deleteStudent);
router.get("/getAll", protect,getAllStudents);
router.get("/:id/getStudent",protect, getStudentById);

module.exports = router;