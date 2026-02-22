const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "API is working 🚀" }));
app.get("/clients", async (req, res) => {
  const clients = await prisma.client.findMany({
    orderBy: { id: "desc" },
    include: { transactions: true },
  });
  res.json(clients);
});

app.post("/clients", async (req, res) => {
  const { name, industry } = req.body;
  if (!name || !industry) {
    return res.status(400).json({ error: "name/industry required" });
  }

  const owner = await prisma.user.findFirst({ orderBy: { id: "asc" } });
  if (!owner) {
    return res
      .status(400)
      .json({ error: "No users found. Create a user first." });
  }

  const client = await prisma.client.create({
    data: { name, industry, ownerId: owner.id },
  });

  res.json(client);
});

// ---------- Users (暫時保留，方便測試) ----------
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.post("/users", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email/password required" });

  const user = await prisma.user.create({ data: { email, password } });
  res.json(user);
});

// ---------- Clients ----------
app.get("/clients", async (req, res) => {
  const clients = await prisma.client.findMany({
    orderBy: { id: "desc" },
    include: { transactions: true },
  });
  res.json(clients);
});

app.post("/clients", async (req, res) => {
  const { name, industry } = req.body;
  if (!name || !industry)
    return res.status(400).json({ error: "name/industry required" });

  const owner = await prisma.user.findFirst({
    orderBy: { id: "asc" },
  });

  if (!owner)
    return res
      .status(400)
      .json({ error: "No users found. Create a user first." });

  const client = await prisma.client.create({
    data: {
      name,
      industry,
      ownerId: owner.id,
    },
  });

  res.json(client);
});

app.put("/clients/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { name, industry } = req.body;

  const updated = await prisma.client.update({
    where: { id },
    data: {
      ...(name ? { name } : {}),
      ...(industry ? { industry } : {}),
    },
  });
  res.json(updated);
});

app.delete("/clients/:id", async (req, res) => {
  const id = Number(req.params.id);

  // 先刪交易，避免 FK 卡住
  await prisma.transaction.deleteMany({ where: { clientId: id } });
  await prisma.client.delete({ where: { id } });

  res.json({ ok: true });
});

// ---------- Transactions (掛在 client 底下) ----------
app.get("/clients/:id/transactions", async (req, res) => {
  const clientId = Number(req.params.id);

  const txs = await prisma.transaction.findMany({
    where: { clientId },
    orderBy: { id: "desc" },
  });
  res.json(txs);
});

app.post("/clients/:id/transactions", async (req, res) => {
  const clientId = Number(req.params.id);
  const { amount } = req.body;

  const num = Number(amount);
  if (!Number.isFinite(num))
    return res.status(400).json({ error: "amount must be a number" });

  const tx = await prisma.transaction.create({
    data: { amount: num, clientId },
  });
  res.json(tx);
});

app.delete("/transactions/:id", async (req, res) => {
  const id = Number(req.params.id);
  await prisma.transaction.delete({ where: { id } });
  res.json({ ok: true });
});

app.listen(4000, () => console.log("Server running on port 4000"));
