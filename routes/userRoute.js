const router = require("express").Router();
const { getuserCtrl,getprofileuserCtrl,updateUserprofilectrL,getuserCountCtrl,profilephotoUplodeCtrl,DeleteUserProfileCtl} = require("../controllers/userController");
const {verifytokenandadman,verifytokenonlyuser,veryfiytoken, verifytokenandAthorizatian } = require("../midealwear/frefyToken");
const validateobjectid = require("../midealwear/validateobjectid");
const photouplode = require("../midealwear/photoUplode");


router.route("/profile").get( verifytokenandadman,getuserCtrl);
router.route("/profile/:id")
             .get( validateobjectid,getprofileuserCtrl)
             .put( validateobjectid,verifytokenonlyuser,updateUserprofilectrL)
             .delete(validateobjectid,verifytokenandAthorizatian,DeleteUserProfileCtl);

router.route("/count").get( verifytokenandadman,getuserCountCtrl);

router.route("/profile-photo-uploded")
.post(veryfiytoken,photouplode.single("image"),profilephotoUplodeCtrl);


module.exports= router;