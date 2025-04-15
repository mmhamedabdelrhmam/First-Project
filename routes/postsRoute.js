const router = require("express").Router();
const photouplode = require("../midealwear/photoUplode");
const {
       createpostCtrl,
       AllgetPostCtrl,
       getSinglepostCntrl,
       grtpostCountCtrl,
       deletepostCtrl,
       updatepostCtrl,
       updateimagepostCtrl,
       logerpostlikesctrl,
 } = require("../controllers/postController");
const {veryfiytoken} = require("../midealwear/frefyToken");
const validateobjectid = require("../midealwear/validateobjectid");



router.route("/")
       .post(veryfiytoken,photouplode.single("image"),createpostCtrl)
       .get(AllgetPostCtrl);
       

//  api/posts/count
router.route("/count").get(grtpostCountCtrl);

router.route("/:id")
.get(validateobjectid,getSinglepostCntrl)
.delete(validateobjectid,veryfiytoken,deletepostCtrl)
.put(validateobjectid,veryfiytoken,updatepostCtrl);

router.route("/liked/:id").put(validateobjectid,veryfiytoken,logerpostlikesctrl );

// api/posts/update-image/:id
router.route("/update-image/:id").put(validateobjectid,veryfiytoken,photouplode.single("image"),updateimagepostCtrl);



module.exports= router;