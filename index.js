const express = require('express');
const app = express();
const PORT =3000;
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const employeeRoutes = require('./routes/employee');
const navbarRoutes = require('./routes/navbar');

app.use('/', navbarRoutes);
app.use('/employee', employeeRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
