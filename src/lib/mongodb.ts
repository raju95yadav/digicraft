/**
 * MongoDB connection configuration placeholder.
 * Replace with your Mongoose or MongoClient connection pool when wiring persistence.
 */
export interface DatabaseConfig {
  uri: string | undefined;
  dbName: string;
}

export const dbConfig: DatabaseConfig = {
  uri: process.env.MONGODB_URI,
  dbName: process.env.MONGODB_DB || "digicraft",
};

export async function connectToDatabase(): Promise<DatabaseConfig> {
  if (!dbConfig.uri) {
    throw new Error(
      "Missing MONGODB_URI environment variable. Add it to .env.local before connecting."
    );
  }
  return dbConfig;
}
