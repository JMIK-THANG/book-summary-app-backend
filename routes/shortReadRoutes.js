const express = require("express");
const authenticateToken = require("../middleware/authentication");
const upload = require("../middleware/upload");
const { shortReadController } = require("../controller/shortReadController");

const shortReadRouter = express.Router();

function shortReadRoutes(pool) {
  const controller = shortReadController(pool);
  shortReadRouter.get("/", controller.getShortReads);
  shortReadRouter.post(
    "/",
    authenticateToken,
    upload.single("image"),
    controller.addShortRead,
  );
  shortReadRouter.put(
    "/:id",
    authenticateToken,
    upload.single("image"),
    controller.updateShortRead,
  );
  shortReadRouter.delete(
    "/:id",
    authenticateToken,
    controller.deleteShortRead,
  );
  return shortReadRouter;
}

module.exports = shortReadRoutes;
