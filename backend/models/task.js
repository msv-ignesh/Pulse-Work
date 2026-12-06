const mongoose = require("mongoose");

const Task = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        required: true,     
    },

    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        required: true,
    },

    status: {
        type: String,
        enum: ["pending", "in-progress", "completed"],
        default: "pending", 
    },

    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }

}, { timestamps: true });

module.exports = mongoose.model("Task", Task);
