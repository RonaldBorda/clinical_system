require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");


// Conectar base de datos
connectDB();


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});