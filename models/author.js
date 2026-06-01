import mongoose from "mongoose";

const authorModel = new mongoose.Schema({
    name: { type: String, required: true },
    bio: { type: String },
    email: { type: String }
},
    { timestamps: true }
)

export default mongoose.model("Author", authorModel);