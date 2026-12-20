const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query(
    "SELECT id, author, content, TO_CHAR(added, 'YYYY/MM/DD | HH24:MI UTC') as formatteddate FROM messages",
  );
  return rows;
}

async function getMessage(id) {
  const { rows } = await pool.query(
    "SELECT id, author, content, TO_CHAR(added, 'YYYY/MM/DD | HH24:MI UTC') as formatteddate FROM messages WHERE id=($1)",
    [id],
  );
  return rows[0];
}

async function addMessage(author, content) {
  await pool.query(
    "INSERT INTO messages (author, content) VALUES (($1), ($2))",
    [author, content],
  );
}

module.exports = { getAllMessages, addMessage, getMessage };
