
const router = require("express").Router();
const {veryfiytoken,verifytokenandadman} = require("../midealwear/frefyToken");
const {CreateCommentCntr,getAllCommentCntr,DeleteCommentCntr,updateCommentCntr}= require("../controllers/commentController");
const validateobjectid = require("../midealwear/validateobjectid");


router.route("/")
  .post(veryfiytoken,CreateCommentCntr)
  .get(verifytokenandadman,getAllCommentCntr );

  router.route("/:id")
  .delete(validateobjectid,veryfiytoken,DeleteCommentCntr)
  .put(validateobjectid,veryfiytoken,updateCommentCntr);


module.exports=router;