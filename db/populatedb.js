const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author VARCHAR ( 50 ),
  content VARCHAR ( 300 ),
  added TIMESTAMP DEFAULT (TIMEZONE('UTC', CURRENT_TIMESTAMP))
);

INSERT INTO messages (author, content) 
VALUES
  ('Me', 'Hey, From me after creating the database'),
  ('John', 'Hey');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv.at(-1),
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
