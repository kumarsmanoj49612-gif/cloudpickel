 const jwt = require("jsonwebtoken");

const generateToken = (student) => {
    return jwt.sign(
        { id: student._id, email: student.email }, 
        process.env.JWT_SECRET, 
        {expiresIn: "3d"}
    );
};

 module.exports = generateToken; 

