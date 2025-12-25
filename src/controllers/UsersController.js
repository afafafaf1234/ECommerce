import User from "../models/User.js";

/**
 * UsersController реализует CRUD для сущности User.
 * Архитектура: Controller -> Model -> (DB), затем Controller -> View/JSON.
 */

export async function getAllUsers(req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    return res.json(users);
  } catch (e) {
    return next(e);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (e) {
    return next(e);
  }
}

export async function createUser(req, res, next) {
  try {
    const payload = {
      email: req.body.email,
      name: req.body.name,
      role: req.body.role,
      phone: req.body.phone,
    };
    const created = await User.create(payload);
    return res.status(201).json(created);
  } catch (e) {
    // duplicate email
    if (e?.code === 11000) {
      e.status = 409;
      e.message = "Email already exists";
    }
    return next(e);
  }
}

export async function updateUser(req, res, next) {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          email: req.body.email,
          name: req.body.name,
          role: req.body.role,
          phone: req.body.phone,
        },
      },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) return res.status(404).json({ message: "User not found" });
    return res.json(updated);
  } catch (e) {
    if (e?.code === 11000) {
      e.status = 409;
      e.message = "Email already exists";
    }
    return next(e);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ message: "User not found" });
    return res.json({ message: "User deleted", id: deleted._id });
  } catch (e) {
    return next(e);
  }
}

/* -------- Pages (View) -------- */

export async function renderUsersList(req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    return res.render("userList.html", { users });
  } catch (e) {
    return next(e);
  }
}

export function renderNewUserForm(req, res) {
  return res.render("userForm.html", { mode: "create", user: null, error: null });
}

export async function renderEditUserForm(req, res, next) {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) return res.status(404).render("error.html", { message: "User not found" });
    return res.render("userForm.html", { mode: "edit", user, error: null });
  } catch (e) {
    return next(e);
  }
}

export async function handleUserFormSubmit(req, res, next) {
  try {
    // HTML forms send POST; method-override allows PUT.
    const isEdit = Boolean(req.params.id);
    const payload = {
      email: req.body.email,
      name: req.body.name,
      role: req.body.role,
      phone: req.body.phone,
    };

    if (isEdit) {
      await User.findByIdAndUpdate(req.params.id, { $set: payload }, { runValidators: true });
    } else {
      await User.create(payload);
    }
    return res.redirect("/users/page/list");
  } catch (e) {
    // re-render the form with error
    const mode = req.params.id ? "edit" : "create";
    const user = req.params.id ? { _id: req.params.id, ...req.body } : req.body;
    return res.status(400).render("userForm.html", { mode, user, error: e.message });
  }
}