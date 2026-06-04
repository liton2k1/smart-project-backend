import { Router } from "express";
import { UserControllers } from "./user.controller";
import { Role } from "./user.interface";
import { checkAuth } from "../../middlewares/checkAuth";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserZodSchema, updateUserZodSchema } from "./user.validation";
import { multerUpload } from "../../config/multer";

const router = Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  UserControllers.createUser,
);
router.get("/", checkAuth(Role.ADMIN), UserControllers.getAllUsers);
router.patch(
  "/:id",
  multerUpload.single("profile"),
  validateRequest(updateUserZodSchema),
  checkAuth(...Object.values(Role)),
  UserControllers.updateUser,
);
router.delete("/:id", checkAuth(Role.ADMIN), UserControllers.deleteUser);

export const UserRoutes = router;
