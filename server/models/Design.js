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

    fileId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
    
},

    uploadDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Design", designSchema);