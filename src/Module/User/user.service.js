import user from "../../DB/models/user.model.js";

export async function signup(req, res, next) {
  const { name, email, password, role } = req?.body ?? {};
  if (email) {
    const isEmailExist = await user.findOne({
      where: {
        email: email,
      },
    });
    if (isEmailExist) {
      res.status(409).json({ message: "Email already exists." });
      return;
    }
  }

  const userRecord = user.build({
    name,
    email,
    password,
    role,
  });

  try {
    await userRecord.save();
  } catch (err) {
    if (
      err.name === "SequelizeValidationError" ||
      err.message === "name length must be greater than 2"
    ) {
      res.status(400).json({ message: err.message });

      return;
    }

    res.status(500).json({ message: err.message });
    return;
  }

  res.json({ message: "User added successfully." });
}
export async function upsertUser(req, res, next) {
  const id = req?.params?.id;
  const { name, email, password, role } = req?.body ?? {};
  if (id) {
    try {
      await user.upsert(
        { id, name, email, password, role },
        { validate: false },
      );
      res.status(201).json({ message: "User created or updated successfully" });
      return;
    } catch (err) {
      console.log("-------update Error ---------");
      console.error(err);
      res.status(400).json({ message: err.name });
      return;
    }
  }
}
export async function searchUserByEmail(req, res, next) {
  const email = req?.query?.email;
  if (email) {
    const userRecord = await user.findOne({
      where: {
        email,
      },
      attributes: { exclude: ["password"] },
    });
    if (userRecord) {
      res.json({ user: userRecord });
      return;
    }
    res.status(404).json({ message: "no user found" });
    return;
  }
  res.status(400).json({ message: "please add the email query" });
}
export async function getUserByPK(req, res, next) {
  const id = req?.params?.id;
  if (id) {
    const userRecord = await user.findByPk(id, {
      attributes: {
        exclude: ["password", "role"],
      },
    });
    if (userRecord) {
      res.json(userRecord);
      return;
    }
    res.status(404).json({ message: "no user found" });
    return;
  }
  res.status(400).json({ message: "please add the id parameter" });
}
