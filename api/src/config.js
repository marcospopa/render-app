// Toda la configuración sale de variables de entorno (así crece sin tocar código).
export const config = {
  port: process.env.PORT || 3000, // Render inyecta PORT
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
};
