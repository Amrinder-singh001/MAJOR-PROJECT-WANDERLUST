const express = require("express");
const router = express.Router({mergeParams : true});
const { reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const CustomError = require("../utils/CustomError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { isLoggedIn, isOwner, reviewValidate, isreviewAuthor } = require("../middleware.js");


  //  Reviews :-> post route -> in this route we will create a review for a specific listing and then save it in the database.
  router.post("/", 
    isLoggedIn,
    reviewValidate,
    wrapAsync(async (req, res) => {
    let {rating : newRating, comment : newComment} = req.body;
    let {id} = req.params;
     let listing = await Listing.findById(id);
     let newReview = new Review({
      rating : newRating,
      comment : newComment
     })
  
      listing.reviews.push(newReview);
      newReview.author = req.user._id;
      console.log(newReview);
      await listing.save();
      await newReview.save();
  
      // console.log(newReview);
      // console.log(id);
      req.flash("success", "New Review Added Sucessfully!");
      res.redirect(`/listings/${req.params.id}`);
  }))
  
  // Delete review [route]
  router.delete("/:reviewId",
    isreviewAuthor,
    wrapAsync(async (req, res) => {
    let {id, reviewId} = req.params;
    let listing = await Listing.findById(id);
    listing.reviews.pull(reviewId);
    await listing.save();
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted Sucessfully!");
    res.redirect(`/listings/${req.params.id}`);
  }))

  module.exports = router;