const express = require("express");
const router = express.Router({mergeParams : true});
const { reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const CustomError = require("../utils/CustomError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { isLoggedIn, isOwner, reviewValidate, isreviewAuthor } = require("../middleware.js");

const reviewController = require("../controller/review.js");

  // Reviews :-> post route -> in this route we will create a review for a specific listing and then save it in the database.
  router.post("/", 
    isLoggedIn,
    reviewValidate,
    wrapAsync(reviewController.addReview));
  
  // Delete review [route]
  router.delete("/:reviewId",
    isreviewAuthor,
    wrapAsync(reviewController.deleteReview))

  module.exports = router;