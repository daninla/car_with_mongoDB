module.exports = {
  development: {
    host: process.env.MONGO_HOST || "127.0.0.1",
    port: process.env.MONGO_PORT || 27017,
    dbName: process.env.MONGO_DB_NAME || "cars",
  },
};
