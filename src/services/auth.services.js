import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { MongoClient, ObjectId } from 'mongodb';
import 'dotenv/config';


export const register = async ( email, password) => {
    try {
        console.log("Attempting to register user with:", { email, password });
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log("Password hashed successfully.");
        const user = new User({
        email: email,
        password: hashedPassword,

        });
        console.log("User object created:", user);

        await user.save();
        console.log("User saved successfully.");

        return user;

    } catch (error) {
        console.log("Error during registration:", error);
        return null;
        
    }
};



export const login = async (email, password) => {
  const client = new MongoClient(process.env.MONGO_URL);

  try {
    await client.connect();
    const db = client.db();
    const user = await db.collection("users").findOne({ email });

    if (!user) {
      console.log("❌ User not found with email:", email);
      return null;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ Password mismatch for:", email);
      return null;
    }

    // ✅ Sign JWT with correct payload
    const token = jwt.sign(
      {
        id: user._id.toString(),  // <-- convert ObjectId to string
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // longer duration
      
    );

    // ✅ Return safe user object
    const safeUser = {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      currentStreak: user.currentStreak || 0,
      longestStreak: user.longestStreak || 0,
      lastCompletedDay: user.lastCompletedDay || null
    };

    return { token, user: safeUser };
  } catch (error) {
    console.log("❌ Login Error:", error.message);
    return null;
  } finally {
    await client.close();
  }
};

