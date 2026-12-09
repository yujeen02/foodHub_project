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

//등록하기
const postData = async (data) => {
  const query = `
      INSERT INTO foodlist (image, subImage1, subImage2, resName, foodName, tag, price, comment, address, latitude, longitude, rating, category)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

  const values = [
    data.image,
    data.subImage1,
    data.subImage2,
    data.resName,
    data.foodName,
    data.tag,
    data.price,
    data.comment,
    data.address,
    data.latitude,
    data.longitude,
    data.rating,
    data.category,
  ];

  const [result] = await pool.query(query, values);
  return result;
};

// 해당 아이디를 가진 row 삭제
const deleteRow = async (id) => {
  const query = "DELETE FROM foodlist WHERE id = ?";
  await pool.query(query, [id]);
};

//해당아이디를 가진 데이터 수정
const updateRow = async (data) => {
  try {
    const query = `
      UPDATE foodlist 
      SET image = ?, subImage1 = ?, subImage2 = ?, resName = ?, foodName = ?, tag = ?, price = ?, comment = ?, address = ?, latitude = ?, longitude = ?, rating = ?, category = ?
      WHERE id = ?
    `;
    const values = [
      data.image,
      data.subImage1,
      data.subImage2,
      data.resName,
      data.foodName,
      data.tag,
      data.price,
      data.comment,
      data.address,
      data.latitude,
      data.longitude,
      data.rating,
      data.category,
      data.id,
    ];

    console.log("업데이트할 데이터:", values);
    await pool.query(query, values);
  } catch (e) {
    console.error("❌ 업데이트 실패:", e);
    throw e;
  }
};

module.exports = {
  allData,
  getOne,
  postData,
  deleteRow,
  updateRow,
};
