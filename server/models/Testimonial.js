const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    designation: {
    type: String,
    required: false,
    trim: true,
    default: ""
},

    message: {
        type: String,
        required: true,
        trim: true
    },

    featured: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Testimonial", testimonialSchema);