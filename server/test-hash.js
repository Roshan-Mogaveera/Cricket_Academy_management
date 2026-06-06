const bcrypt = require('bcryptjs');
const dbHash = '$2a$10$eOGUsqtTEARGnSXqFN.1i.ahB820c631X/cV/fPbOkvK/dGNlDV5S';
const isMatch = bcrypt.compareSync('student123', dbHash);
console.log('Does student123 match dbHash?', isMatch);
