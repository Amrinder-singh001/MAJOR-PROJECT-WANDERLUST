const Listing = require("../models/listing.js");

// 1 index route to show all lists.(Home route)
module.exports.index = async (req, res) => {
    let allLists = await Listing.find({});
    res.render("listing/index.ejs", {allLists});
}

// 2 route for accepting the post request before adding new list.
module.exports.showList = async (req, res) => {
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
}

// 3 route for showing only new list from
module.exports.rendernewForm = (req, res) => {
    res.render("listing/new.ejs");
}

// 4 route for accepting the post request before adding new list.
module.exports.addnewList = async (req, res, next) => {
    let {title ,description, image, price, location, country} = req.body;

    let url = req.file.path;
    let filename = req.file.filename;

     let addingNewList = new Listing({
        title : title,
        description : description,
        image : image,
        price : price,
        location : location,
        country : country
     })
     addingNewList.owner = req.user._id;
     addingNewList.image = {url, filename};
     await addingNewList.save()
     req.flash("success", "New Listing Added!");
     res.redirect("/listings");
}

// 5 route for showing only the edit form through an get request.
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    let listId = await Listing.findById(id);
     res.render("listing/edit.ejs", {listId});
}

// 6 route for actaully edit form through an put request.
module.exports.editList = async (req, res) => {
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
}

 // 7 Delete route using a delete request
module.exports.deleteList = async(req, res) => {
    let {id} = req.params;
    let deletedId = await Listing.findByIdAndDelete(id);
    console.log(deletedId);
    req.flash("success", "Lisitng Deleted Sucessfully!");
    res.redirect("/listings")
}