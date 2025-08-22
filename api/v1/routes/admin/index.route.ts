// file chứa tất cả các route khi chúng ta gọi đến thì sẽ chạy vào
// const authMiddleware = require("../middlewares/auth.middleware");
import { Express } from "express";
import * as authMiddleware  from"../../middlewares/admin/auth.middleware";
import * as connectDb from "../../middlewares/connectMongo.middware"

const adminRoutes = (app: Express):void => {
  const prefixAdmin = "admin";

  app.use(connectDb.connectMongo);

  // app.use(`/api/v1/${prefixAdmin}/products`, authMiddleware.requireAuth, productRoute);

  // app.use(`/api/v1/${prefixAdmin}/products-category`, authMiddleware.requireAuth, productCategoryRoute);
  
  // app.use(`/api/v1/${prefixAdmin}/auth`, authRoute);

}

export default adminRoutes;