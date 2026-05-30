const axios = require('axios');

async function testDelete() {
  try {
    const res = await axios.delete('http://localhost:3000/categories/6');
    console.log('Success:', res.status);
  } catch (err) {
    console.error('Error:', err.message, err.response?.status, err.response?.data);
  }
}

testDelete();
