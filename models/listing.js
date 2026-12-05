// for listing models
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews");

const listingSchema = new mongoose.Schema({
     title: {
        type : String,
        required : true,
        runValidators : true,
    },
     description: {
        type : String, 
        required : true,
        runValidators : true,
     },
     image: {
        url : {
         type : String,
        },
        filename : {
          type : String,
        }
     },
     price: { 
        type : Number,
        required : true,
        runValidators : true,
     }, 
     location: {
        type : String,
        required : true,
        runValidators : true,
     },
     country: {
        type : String,
        required : true,
        runValidators : true,
     },
     reviews : [
      {
         type : Schema.Types.ObjectId,
         ref : "Review"
     }
   ],
     owner : {
        type : Schema.Types.ObjectId,
        ref : "User"
     }
})



// mongoose middleware 
// why : Jab hum apni Listing delete karte hain, toh us listing ke saath jo reviews attached hain, woh bhi automatically delete hone chahiye isliye.
listingSchema.post("findOneAndDelete", async function(listing) {
      if (listing) {
         await mongoose.model("Review").deleteMany({
             _id: { $in: listing.reviews } 
         });
      }
});



const Listing = new mongoose.model("Listing", listingSchema);
module.exports = Listing;