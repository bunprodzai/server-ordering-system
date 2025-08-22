import express from "express";
const route = express.Router();
import * as controller from "../../controllers/admin/auth.controller"

route.post("/login", controller.loginPost);

export default route;