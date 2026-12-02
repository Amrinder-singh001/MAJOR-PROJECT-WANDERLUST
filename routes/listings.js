const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const CustomError = require("../utils/CustomError.js");
const { listingSchema } = require("../schema.js");
const { reviewSchema } = require("../schema.js");
let Listing = require("../models/listing.js");
const mongoose = require("mongoose");
const flash = require("connect-flash");
const { isLoggedIn, isOwner, listingValidate } = require("../middleware.js");


// index route to show all lists.(Home route)
//Jo bi fn async hei usko hm wrapAsync mei convert krenge.
router.get("/",
  listingValidate,
  wrapAsync(async (req, res) => {
 let allLists = await Listing.find({});
 res.render("listing/index.ejs", {allLists});
}))

//route for creating new list
router.get("/new", isLoggedIn, (req, res) => {
    res.render("listing/new.ejs");
 })
 
 // route for showing specfic list at /listing/:id
router.get("/:id",
  listingValidate,
  isLoggedIn,
  wrapAsync(async (req, res) => {
  let { id } = req.params;
  let listId = await Listing.findById(id).populate({path : "reviews", 
    populate : {
    path : "author"
  }
})
  .populate("owner");

  // console.log(listId);
  if(!listId){
    req.flash("error", "For which listing you requested deos not existed!")
    return res.redirect("/listings");
  }
  res.render("listing/show.ejs", { listId })
}))

 
 // 2 route for accepting the post request before adding new list.
 router.post("/", 
    listingValidate,
    isLoggedIn,
    wrapAsync(async (req, res, next) => {
     let {title ,description, image, price, location, country} = req.body;
      let addingNewList = new Listing({
         title : title,
         description : description,
         image : image,
         price : price,
         location : location,
         country : country
      })
      addingNewList.owner = req.user._id;
      let newChat = await addingNewList.save()
      req.flash("success", "New Listing Added!");
      res.redirect("/listings");
 }))

//route for showing only the edit form through an get request.
router.get("/:id/edit", 
    isLoggedIn,
    isOwner,
    listingValidate,
    wrapAsync(async (req, res) => {
    let { id } = req.params;
    let listId = await Listing.findById(id);
     res.render("listing/edit.ejs", {listId});
  }))
  //route for actaully edit form through an put request.
  router.put("/:id", 
    isLoggedIn,
    isOwner,
    listingValidate,
    wrapAsync(async (req, res) => {
       let { id } = req.params;
       let {title : newtitle, description : newdes, image : newimage, price : newprice, location : newloc, country : newcon} = req.body;
      let updatedlist = await Listing.findByIdAndUpdate(id, 
        {
          title : newtitle,
          description : newdes,
          image : newimage,
          price : newprice,
          location : newloc,
          country : newcon
        }, 
        {runValidators : true});
        req.flash("success", "Listing Updated Sucessfully!");
      res.redirect(`/listings/${id}`);
  }))

  
  //Delete route using a delete request
  router.delete("/:id",
    isLoggedIn,
    isOwner,
    wrapAsync (async(req, res) => {
    let {id} = req.params;
    let deletedId = await Listing.findByIdAndDelete(id);
    console.log(deletedId);
    req.flash("success", "Lisitng Deleted Sucessfully!");
    res.redirect("/listings")
  }))

  module.exports = router;