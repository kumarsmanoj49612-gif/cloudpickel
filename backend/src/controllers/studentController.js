const Student = require("../models/Student");
const generateToken = require("../utils/generateToken")

const registerStudent = async (req, res) => {
    try {
        const { name, age, email, rollNumber, courses, phone, address } = req.body;

        if (!name || !age || !email || !rollNumber || !courses || !phone || !address ) {
            return res.status(400).json({ message: "All fields required" });
        }
        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ message: "Student already exists" });
        }

        const student = await Student.create({
            name,
            age,
            email,    
            rollNumber,
            courses,
            phone,
            address,
            
        });

        res.status(201).json({
            message: "Student added successfully",
       
        });
    } catch (error) {
        res.status(500).json({ message: "Server error"});
        console.log(error);
    }

};

const getAllStudents = async (req, res) => {
    try {
      

        const students = await Student.find();
    
        res.status(200).json({
            message: "Students fetched successfully",
            students,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
        console.log(error);
    }
};

const getStudentById = async (req, res) => {
    try {
        const{id} = req.params;

        const students = await Student.findById(id);
        const email=students.email
    
        res.status(200).json({
            message: "Students fetched successfully",
            email,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
        console.log(error);
    }
};


const loginStudent = async (req, res) => {
    try {
        const { email, rollNumber } = req.body;

        if (!email || !rollNumber) {
            return res.status(400).json({ message: "All fields required" });
        }
        const student = await Student.findOne({ email, rollNumber });
        if (!student) {
            return res.status(401).json({ message: "Invalid credentials" });
        }   
        res.status(200).json({
            message: "Login successful",
            token: generateToken(student),
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
        console.log(error);
    }
};


const updateStudent = async (req, res) => {
    try {
        const {id} = req.params;
        const {email, rollNumber} = req.body;

         if (!email || !rollNumber) {
            return res.status(400).json({ message: "All fields required" });
        }

        const student = await Student.findByIdAndUpdate(
            id,
            req.body,
        {new: true}
        );
        
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
            console.log(req.body);
        }


        res.json({
            message:"Student updated successfully",
            student,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error"});
    }
};

const deleteStudent = async(req, res) => {
    try{
        const{id} = req.params;
        
        const student = await Student.findByIdAndDelete(id);

        res.json({
            message:"Student deleted successfully",
            student,
        });
    }catch(error){
        res.status(500).json({error:error.message});
    }
};


module.exports = { registerStudent, loginStudent, updateStudent, deleteStudent, getAllStudents, getStudentById };


