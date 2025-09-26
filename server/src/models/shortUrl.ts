import mongoose from "mongoose";
import { nanoid } from "nanoid";  // a library to generate unique ids (short strings) randomly.
const shortUrlSchema=new mongoose.Schema({
    fullUrl:{
        type:String,
        required: true //mandatory
    },
    shortUrl:{
        type: String,
        required: true,
        default: ()=> nanoid().substring(0, 10),  //short url must mave length in between 0 to 10 character.
    },                   // nanoid() produce random string
    clicks:{
        type: Number,
        default: 0
    },
}, {
    timestamps: true, //automatically add created and updated date and time
}

);

export const urlModel= mongoose.model("ShortUrl", shortUrlSchema);
// created a model named ShortUrl where we query and save data in mongodb.