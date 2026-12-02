const Listing = require("./models/listing");
const CustomError = require("./utils/CustomError.js");
const { listingSchema } = require("./schema.js");
const { ReviewSchema } = require("./schema.js");
const Review = require("./models/reviews.js");


// 1. Middleware to check if user is logged in or not.
module.exports.isLoggedIn = (req, res, next) => {
   if(!req.isAuthenticated()){
      req.session.redirectUrl = req.originalUrl;
      req.flash("error", "You must be logged in!!");
      return res.redirect("/login");
   }
   next();
}


// 2. Middleware to save the redirect URL in locals for use in templates.
module.exports.saveRedirectUrl = (req, res, next) => {
   if( req.session.redirectUrl){
      res.locals.redirectUrl =  req.session.redirectUrl;
   }
   next();
}


// 3. Middleware to check if the logged-in user is the owner of the listing.
module.exports.isOwner = (req, res, next) => {
   let {id} = req.params;
   Listing.findById(id)
      .then(listing => {
         if(!listing.owner.equals(req.user._id)){
            req.flash("error", "You are not the owner of this listing!");
            return res.redirect(`/listings/${id}`);
         }
         next();
      })
      .catch(err => {
         console.log(err);
         req.flash("error", "Something went wrong!");
         res.redirect("/listings");
      });
}


// 4. Middleware to validate the listing data using Joi schema.
module.exports.listingValidate = (req, res, next) => {
   let {error} = listingSchema.validate(req.body);
   console.log(error);
 
   if (error) {
     throw new CustomError(400, error.message);
 }else{
     next();
 }};
 

// 5. Middleware to validate the review data using Joi schema.
module.exports.reviewValidate = (req, res, next) => {
   let {error} = ReviewSchema.validate(req.body);
   console.log(error);
 
   if (error) {
     throw new CustomError(400, error.message);
 }else{
     next();
 }}


 module.exports.isreviewAuthor = (req, res, next) => {
   let {id, reviewId} = req.params;
   Review.findById(reviewId)
      .then(review => {
         if(!review.author.equals(res.locals.currUser._id)){
            req.flash("error", "You are not the author of this review!");
            return res.redirect(`/listings/${id}`);
         }
         next();
      })
      .catch(err => {
         console.log(err);
         req.flash("error", "Something went wrong!");
         res.redirect("/listings");
      })};      