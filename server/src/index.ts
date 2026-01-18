import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5173;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("testing!");
});

app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);
});
