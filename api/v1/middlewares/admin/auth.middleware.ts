// const Account = require("../../models/account.model");
// const Role = require("../../models/roles.model")
// const jwt = require("jsonwebtoken");

export const requireAuth = async (req: Request, res: Response, next: any) => {

  // const authHeader = req.headers.authorization;
  // if (!authHeader || !authHeader.startsWith("Bearer ")) {
  //   return res.status(400).json({
  //     code: 400,
  //     message: "Chưa gửi token!",
  //   });
  // }

  // const token = authHeader.split(" ")[1]; // Lấy token sau "Bearer "
  // if (!token) {
  //   res.json({
  //     code: 400,
  //     message: "Không tìm thấy token!",
  //   });
  //   return;
  // }

  // try {
  //   const decoded = jwt.verify(token, process.env.JWT_SECRET);

  //   const user = await Account.findOne({ _id: decoded.id }).select(" -password");

  //   const role = await Role.findOne({ _id: user.role_id }).select("permissions title");

  //   req.role = role;
  //   req.userAuth = user;

  //   next();
  // } catch (error) {
  //   res.json({
  //     code: 500,
  //     message: "Lỗi server!",
  //   });
  //   return;
  // }
};
