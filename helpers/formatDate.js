function getFormattedDate() {
  const date = new Date();
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const day = date.getUTCDate();
  const hour = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  return `${year}/${month}/${day} | ${hour}:${minutes < 10 ? `0${minutes}` : minutes} UTC`;
}

module.exports = getFormattedDate;
