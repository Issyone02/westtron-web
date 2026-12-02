import path from "node:path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  earlyAccess: true,
  schema: path.join("prisma", "schema.prisma"),
  // Prisma 7 automatically reads .env in the root, so no extra dotenv config needed usually
});