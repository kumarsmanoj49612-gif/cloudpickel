const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema(
    {
         name:{
            type: String,
            required: true,
            trim: true
         },
         age:{
            type: Number,
            required: true,
            min: 0
         },
         email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
         },
        rollNumber:{
            type: String,
            required: true,
            unique: true,
        },
        courses:{
            type: [String],
            default: []
        },
        phone:{
            type: Number,
        },
        address:{
            type: String,
        },
        // year:{
        //     type: Number,
        //     required: true,
        //     min: 1,
        //     max: 10
        // }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Student", studentSchema);


