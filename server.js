require("dotenv").config();
const express = require("express");
const { Client } = require("pg");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 10000;
app.use(express.json());

// Conexión a la base de datos Postgres
const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

client.connect()
  .then(() => console.log("✅ Conectado a la base de datos Postgres"))
  .catch(err => console.error("❌ Error DB:", err));

// Middleware para proteger endpoints con JWT
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Token faltante" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Token inválido o expirado" });
    req.user = user;
    next();
  });
}

// Endpoints
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Evolution API en Render funcionando 🚀" });
});

app.get("/users", verifyToken, (req, res) => {
  res.json({ message: "Lista de usuarios (ejemplo)", user: req.user });
});

app.get("/login", (req, res) => {
  const payload = { userId: "123", name: "Test User" };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "24h" });
  res.json({ token });
});

app.get("/", (req, res) => {
  res.json({
    message: "🚀 Evolution API corriendo correctamente!",
    available_endpoints: [
      { path: "/health", description: "Verifica que la API está funcionando" },
      { path: "/users", description: "Lista de usuarios (requiere JWT)" },
      { path: "/login", description: "Genera un token JWT de ejemplo" }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Evolution API escuchando en puerto ${PORT}`);
});
