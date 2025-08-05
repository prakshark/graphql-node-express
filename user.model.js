import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: String
});

const UserGQL = mongoose.model("UserGQL", userSchema);
export default UserGQL;