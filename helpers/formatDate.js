function getFormattedDate(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const hour = date.getHours();
  const minutes = date.getMinutes();
  return `${year}/${month}/${day} | ${hour}:${minutes < 10 ? `0${minutes}` : minutes}`;
}

const convertToLocal = (date) => new Date(Date.parse(date.toLocaleString()));

module.exports = { getFormattedDate, convertToLocal };
