const pool = require("./pool");

// 데이터 전부 가져오기
const allData = async () => {
  const query = "SELECT * FROM foodlist";
  const [rows] = await pool.query(query);
  console.log(rows);
  return rows;
};

// 해당하는 데이터 하나만 가져오기
const getOne = async (id) => {
  const query = "SELECT * FROM foodlist WHERE id = ?";
  const [rows] = await pool.query(query, [id]);
  return rows;
};

// 이름으로 검색
const getByName = async (name) => {
  const query = `SELECT * FROM foodlist WHERE resName LIKE ?`;
  const [rows] = await pool.query(query, [`%${name}%`]);
  return rows;
};

module.exports = {
  allData,
  getOne,
  getByName,
};
