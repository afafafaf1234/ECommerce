import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  renderUsersList,
  renderNewUserForm,
  renderEditUserForm,
  handleUserFormSubmit,
} from "../controllers/UsersController.js";

const router = Router();

// API CRUD (JSON)
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

// Pages
router.get("/page/list", renderUsersList);
router.get("/page/new", renderNewUserForm);
router.get("/page/edit/:id", renderEditUserForm);

// Form submit (create)
router.post("/page/new", handleUserFormSubmit);
// Form submit (edit) -> method override _method=PUT but we also allow POST for simplicity:
router.post("/page/edit/:id", handleUserFormSubmit);

export default router;