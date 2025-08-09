import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://Sania:$ania0309@cluster0.dee3fpy.mongodb.net/FOOD-ORDERING'). then(()=>console.log("DB Connected"));
}