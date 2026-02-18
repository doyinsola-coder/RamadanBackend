import { Schema, model } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: false
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },

    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    
    timezone: {
        type: String,
        required: false
    },
    currentStreak: {
        type: Number,
        default: 0
    },

    longestStreak: {
        type: Number,
        default: 0
    },

    lastCompletedDay: {
        type: Number,
        default: null
    }
}, { timestamps: true });


const User = model("User", userSchema);

export default User;


