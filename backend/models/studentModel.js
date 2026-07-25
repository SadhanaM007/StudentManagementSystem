const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
{
    name: {
    type: String,
    required: [true, "Student name is required"],
    trim: true
    },

    email: {
        type: String,
        required: [true, "Student email is required"],
        unique: true
    },

    phone: {
        type: String,
        required: [true, "Student phone is required"]
    },

    course: {
        type: String,
        required: [true, "Student course is required"]
    },

    department: {
        type: String,
        required: [true, "Student department is required"]
    },

    year: {
        type: Number,
        required: [true, "Student year is required"]
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);
