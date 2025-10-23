const token = localStorage.getItem('token');

const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const getAllProducts = async () => {
  const res = await axios.get('http://localhost:5000/api/products', config);
  return res.data;
};
