const mongoose = require("mongoose");

const designSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    source: {
        type: String,
        enum: ["local", "figma"],
        required: true
    },

    category: {
        type: String,
        enum: ["uiux", "posters", "product", "system"],
        required: true
    },

    figmaUrl: {
    type: String,
    trim: true,
    default: ""
},

    // Link to the image hosted outside the database (Cloudinary etc.)
    imageUrl: {
        type: String,
        trim: true,
        default: ""
    },

    // Full-size poster image shown in the pop-up (posters / product / system)
    posterUrl: {
        type: String,
        trim: true,
        default: ""
    },

    // Legacy: only set for older designs stored in GridFS
    fileId: {
        type: mongoose.Schema.Types.ObjectId,
        required: false
    },

    uploadDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Design", designSchema);
