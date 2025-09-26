import  express  from "express";
import { urlModel } from "../models/shortUrl.js";

export const createUrl=async(
    req:express.Request,
     res: express.Response)=>{
        try{
            console.log("The fullUrl is", req.body.fullUrl); //Logs the fullUrl value that the client sends in the request body.
            const {fullUrl}= req.body; //extracting the full url
            const urlFound= await urlModel.find({ fullUrl }) //check if the given url already exists or not
            if (urlFound.length>0) {  //if already exist
                res.status(409);  //return conflicts
                res.send(urlFound);  //send that existing url
            } else{
                const shortUrl=await urlModel.create({fullUrl})  //create new url document in database
                res.status(201).send(shortUrl);  //send newely created short url
            }
        } catch(error){
            res.status(500).send({"message": "something went wrong!"});  //internal server error

        }
     };

export const getAllUrl=async(
    req:express.Request,
     res: express.Response)=>{
        try {
            const shortUrls=await urlModel.find();  //search for url in database and return empty if no record exist
            if (shortUrls.length==0) {  //means no url found
                res.status(404).send({message: "Short urls not found!"});
                
            } else{
                res.status(200).send(shortUrls);
            }
        } catch (error) {
            res.status(500).send({message: "Something went wrong!"});
            
        }
     };

export const getUrl=async(
    req:express.Request,
     res: express.Response)=>{

    try{
        const shortUrl=await urlModel.findOne({shortUrl: req.params.id}); //search for the particular url using id
        if (!shortUrl) {
            res.status(404).send({message: "Full url not found"});

        } else{
            shortUrl.clicks++;  //increment the clicks
            shortUrl.save();  //update the click increment in database
            res.redirect(`${shortUrl.fullUrl}`);  //redirect the user to the link generated (shorturl)
        }
     }
    
    catch(error){
        res.status(500).send({message: "Something went wrong"});
    }
};

export const deleteUrl=async(
    req:express.Request,
     res: express.Response)=>{
        
    try{
        const shortUrl=await urlModel.findByIdAndDelete({_id: req.params.id});  //find respective url by its id
        if (shortUrl) {
            res.status(200).send({message: "Requested url deleted successfully"});

        } 
     }
    
    catch(error){
        res.status(500).send({message: "Something went wrong"});
    }
     };