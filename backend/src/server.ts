import app from "./app.js";
import prisma from "./config/db.js";
import { config } from "./config/env.js";
import { connectToRedis } from "./config/redis.js";
import { logger } from "./utils/logger.js";

const PORT = config.PORT;

const startServer = async() => {
  try {
    await prisma.$connect();
    logger.info("✅ Database connected successfully");

    await connectToRedis();
    logger.info("✅ Connected to redis successfully");

    const server = app.listen(PORT, ()=>{
      logger.info(`✅ Server running on port ${PORT}`);
    });

    const shutDown = (signal: string) => {
      logger.info(`${signal} received. Shutting down server`);
      server.close(()=>{
        logger.info("Server closed");
        process.exit(0);
      });
    }

    process.on("SIGINT", shutDown);
    process.on("SIGTERM", shutDown);
  } catch(error: any) {
    logger.error("❌ Startup error:", error);
    process.exit(1);
  }
}

startServer();
