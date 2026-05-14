import jwt from "jsonwebtoken";

// demo users (later Supabase DB use pannalaam)
let users = [];

export const register = (req, res) => {
  const { name, email, password } = req.body;

  const userExists = users.find(u => u.email === email);
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);

  res.json({ message: "User registered successfully" });
};

export const login = (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id }, "JWT_SECRET", { expiresIn: "1d" });

  res.json({ token, user });
};