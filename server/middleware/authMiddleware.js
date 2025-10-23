import jwt from 'jsonwebtoken';
//import User from '../models/user.model.js'; // nếu cần lấy thêm user info từ DB

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Token missing' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Optionally: lấy thêm user từ DB nếu cần
    // const user = await User.findById(decoded.id).select('-password');
    // if (!user) return res.status(401).json({ error: 'User not found' });

    req.user = decoded; // hoặc req.user = user
    next();
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized: Token invalid' });
  }
};

export const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: Admin only' });
  }
  next();
};
