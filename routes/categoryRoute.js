const router = require("express").Router();
const {CreateCategoryCtlr,getAllCategoryCtlr,deleteCategoryCtrl} = require("../controllers/CategoryController");
const {verifytokenandadman,veryfiytoken} = require("../midealwear/frefyToken");
const validateobjectid = require("../midealwear/validateobjectid");

router.route("/")
  .post(verifytokenandadman,CreateCategoryCtlr)
  .get(veryfiytoken,getAllCategoryCtlr);

  router.route("/:id").delete(verifytokenandadman,validateobjectid,deleteCategoryCtrl);

module.exports = router;