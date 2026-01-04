import mongoose from "mongoose";
//const MONGO_URI="mongodb://localhost:27017/expenseCrud";
const MONGO_URI="mongodb+srv://dhumbibm:12345@cluster0.4pewoii.mongodb.net/expenseCrud";

const connectDb=async()=>{
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDb connected");
    } catch (error) {
        console.log(error);
    }
};

export default connectDb;