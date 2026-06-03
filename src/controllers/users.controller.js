import users from "../data/users.json" with { type: "json" };

export const getUsers = (req, res) => {
  res.status(200).json({
    ok: true,
    data: users,
  });
};

export const getUserById = (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      ok: false,
      message: "Usuario no encontrado",
    });
  }

  res.status(200).json({
    ok: true,
    data: user,
  });
};