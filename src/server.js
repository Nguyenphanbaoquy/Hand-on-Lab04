const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

// Phục vụ các file tĩnh từ thư mục build của React
app.use(express.static(path.join(__dirname, 'client/build')));


// Bất kì yêu cầu nào không khớp với các file tĩnh ở trên,
// gửi lại file index.html của React.
// Điều này cần thiếu cho routing phía client của SPA.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});


app.listen(PORT, '0.0.0.0', () =>{
    console.log(`Production server is running on http://localhost:${PORT}` );
});