import express from "express";
const routerAdmin = express.Router();
import adminController from "./controllers/restaurant_controller ";
import productController from "./controllers/product_controller";
import makeUploader from "./libs/utils/uploader";

// # ==========              ========= #
// #             Restaurant             #
// # ==========              ========= #

routerAdmin.get("/", adminController.goHome);

routerAdmin
  .get("/login", adminController.getLogin)
  .post("/login", adminController.processLogin);

routerAdmin
  .get("/signup", adminController.getSignup)
  .post(
    "/signup",
    makeUploader("members").single("memberImage"),
    adminController.processSignup,
  );

routerAdmin.get("/logout", adminController.logout);
routerAdmin.get("/check-me", adminController.checkAuthSession);
// # ==========              ========= #
// #               Product             #
// # ==========              ========= #

routerAdmin.get(
  "/product/all",
  adminController.verifyRestaurant,
  productController.getAllProducts,
);

routerAdmin.post(
  "/product/create",
  adminController.verifyRestaurant,
  // makeUploader("products").any(),
  makeUploader("products").array("productImages", 5),
  productController.createNewProduct,
);

routerAdmin.post(
  "/product/:id",
  // "/product/:id/:id2",
  adminController.verifyRestaurant,
  makeUploader("products").array("productImages", 5),
  productController.updateChosenProduct,
);

routerAdmin.get(
  "/product/:id",
  adminController.verifyRestaurant,
  productController.getChosenProduct,
);
// # ==========              ========= #
// #                User               #
// # ==========              ========= #

routerAdmin.get(
  "/user/all",
  adminController.verifyRestaurant,
  adminController.getUsers,
);

routerAdmin.post(
  "/user/edit",
  adminController.verifyRestaurant,
  adminController.updateChosenUser,
);

export default routerAdmin;
