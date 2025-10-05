sequelize.sync({ alter: true })
  .then(() => console.log("✅ Base de datos sincronizada con Sequelize"))
  .catch(err => console.error("❌ Error sincronizando DB:", err));
