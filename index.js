const express = require('express');
const path = require('path');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = 8080;

// ==================== AUTHORIZATION MIDDLEWARE ====================
const authorizeUser = (req, res, next) => {
  const authHeader = req.query.Authorization || '';
  const token = authHeader.startsWith('Bearer ') 
    ? authHeader.split('Bearer ')[1] 
    : null;

  if (!token) {
    return res.status(401).send(`
      <h1 style="text-align:center; margin-top:100px; font-family:Arial">
        Bạn chưa đăng nhập!<br><br>
        <a href="/" style="color:blue">Quay lại trang đăng nhập</a>
      </h1>
    `);
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY, { algorithms: ['HS256'] });
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).send(`
      <h1 style="text-align:center; margin-top:100px; font-family:Arial; color:red">
        Token hết hạn hoặc không hợp lệ!<br><br>
        <a href="/" style="color:blue">Đăng nhập lại</a>
      </h1>
    `);
  }
};


// ==================== ROUTES ====================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/html/login.html'));
});

// CSS
app.get('/css/login.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/css/login.css'));
});
app.get('/css/index.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/css/index.css'));
});
app.get('/css/admin.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/css/admin.css'));
});

// JS
app.get('/js/login.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/js/login.js'));
});
app.get('/js/app.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/js/app.js'));
});

// Bundle (nếu có dùng webpack/vite)
app.get('/dist/login.bundle.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/dist/login.bundle.js'));
});
app.get('/dist/app.bundle.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/dist/app.bundle.js'));
});

// Assets
app.get('/assets/eth5.jpg', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/assets/eth5.jpg'));
});

// Favicon
app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/favicon.ico'));
});

// ==================== TRANG CHÍNH – CÓ HỖ TRỢ QUERY STRING ====================
// Trang admin – chấp nhận cả /admin.html và /admin.html?Authorization=Bearer xxx
app.get('/admin.html', authorizeUser, (req, res) => {
  res.sendFile(path.join(__dirname, 'src/html/admin.html'));
});
app.get('/admin.html*', authorizeUser, (req, res) => {  // Bắt mọi thứ sau admin.html
  res.sendFile(path.join(__dirname, 'src/html/admin.html'));
});

// Trang user
app.get('/index.html', authorizeUser, (req, res) => {
  res.sendFile(path.join(__dirname, 'src/html/index.html'));
});
app.get('/index.html*', authorizeUser, (req, res) => {  // Bắt cả khi có token dài
  res.sendFile(path.join(__dirname, 'src/html/index.html'));
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
  console.log(`Frontend server đang chạy tại: http://localhost:${PORT}`);
  console.log(`Đăng nhập tại: http://localhost:${PORT}`);
});