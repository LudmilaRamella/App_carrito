// test_db.js
const sequelize = require("./config/database");

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida correctamente con mi_carrito");
  } catch (error) {
    console.error("❌ Error al conectar con la base de datos:", error);
  } finally {
    await sequelize.close();
  }
})();
