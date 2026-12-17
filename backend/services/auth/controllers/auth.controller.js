import { getAuth } from "firebase-admin/auth";
import crypto from "crypto";
import app from "../config/firebase.js";
import userModel from "../models/user.model.js";
import redis from "../../../shared/redis/redis.js";

export const login = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) {
            return res.status(400).json({ message: "Token is required" });
        }

        const decoded = await getAuth(app).verifyIdToken(token);
        let user = await userModel.findOne({
            firebaseUid: decoded.uid
        });

        if (!user) {
            user = await userModel.create({
                firebaseUid: decoded.uid,
                name: decoded.name || decoded.email,
                userName: decoded.name || decoded.email,
                email: decoded.email,
                userEmail: decoded.email,
                avatar: decoded.picture || decoded.avatar || ""
            });
        }

        const sessionId = crypto.randomUUID();
        await redis.set(`session- ${sessionId}`, JSON.stringify({
            userid: user._id,
            name: user.name,
            email: user.email,
            avatar : user.avatar
        }));


        res.cookie('session', sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "User Logged in", 
            user
        });
    } catch (error) {
        console.error("Login controller error:", error);
        return res.status(500).json({
            message: `login error ${error.message || error}`
        });
    }
};
export const logout = async (req, res)=>{
    try{
        const sessionId = req.cookies?.session
        await redis.del(`session ${sessionId}`);
        res.clearCookie('session');

        res.status(200).json({
            message: 'User loggout successfully'
        })
    }catch(error){ 
        res.status(500).json({
            message: 'Logout error',
            error
        })
    }
}