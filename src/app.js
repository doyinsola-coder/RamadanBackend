import express from 'express'
import setupMiddlewares from './middlewares/middlewares.js';
import AuthRouter from './routes/auth.routes.js';
import WorshipRoutes from './routes/dailyworship.routes.js';
import analyticsRoutes from "./routes/analytics.routes.js";


const app = express();


setupMiddlewares(app);

app.use("/api/auth", AuthRouter)
app.use( "/api/worship", WorshipRoutes)
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Ramadan Companion API");
});


export default app;