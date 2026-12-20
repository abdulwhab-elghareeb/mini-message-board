const { Pool } = require("pg");

module.exports = new Pool({
  connectionString:
    process.env.NODE_ENV === "prod"
      ? process.env.DATABASE_PUBLIC_URL
      : process.env.DEV_DB_URL,
});
