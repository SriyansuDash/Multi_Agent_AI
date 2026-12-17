import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    firebaseUid: {
        type: String,
        required: true,
        unique: true
    },
    userName: { type: String },
    name: { type: String },
    userEmail: { type: String },
    email: { type: String },
    password: { type: String, required: false },
    avatar: { type: String }
}, {
    timestamps: true
});

const userModel = mongoose.model('user', userSchema);
export default userModel