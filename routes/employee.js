const express = require('express')
const router = express.Router()
const employees = [
  {
    employeeid: 1,
    employeeName: "Alice Johnson",
    employeeDesignation: "Software Engineer",
    employeeLocation: "New York",
    salary: 95000
  },
  {
    employeeid: 2,
    employeeName: "Mark Thompson",
    employeeDesignation: "Product Manager",
    employeeLocation: "San Francisco",
    salary: 110000
  },
  {
    employeeid: 3,
    employeeName: "Sarah Chen",
    employeeDesignation: "UX Designer",
    employeeLocation: "Austin",
    salary: 88000
  },
  {
    employeeid: 4,
    employeeName: "David Miller",
    employeeDesignation: "Data Analyst",
    employeeLocation: "Chicago",
    salary: 82000
  },
  {
    employeeid: 5,
    employeeName: "Elena Rodriguez",
    employeeDesignation: "DevOps Engineer",
    employeeLocation: "Seattle",
    salary: 105000
  }
];

router.get('/', (req, res) => {
  res.render('viewemployee', { employees });
});

/* ADD FORM */
router.get('/add', (req, res) => {
  res.render('addemployee');
});
let nextId=6
/* ADD EMPLOYEE */
router.post('/add', (req, res) => {
  const { employeeName, employeeDesignation, employeeLocation, salary } = req.body;

  employees.push({
    employeeid: nextId++,
    employeeName,
    employeeDesignation,
    employeeLocation,
    salary
  });

  res.redirect('/employee');
});

/* EDIT FORM */
router.get('/edit/:id', (req, res) => {
  const employee = employees.find(e => e.employeeid == req.params.id);
  res.render('editemployee', { employee });
});

/* UPDATE EMPLOYEE */
router.post('/edit/:id', (req, res) => {
  const employee = employees.find(e => e.employeeid == req.params.id);

  employee.employeeName = req.body.employeeName;
  employee.employeeDesignation = req.body.employeeDesignation;
  employee.employeeLocation = req.body.employeeLocation;
  employee.salary = req.body.salary;

  res.redirect('/employee');
});

/* DELETE EMPLOYEE */
router.get('/delete/:id', (req, res) => {
  employees = employees.filter(e => e.employeeid != req.params.id);
  res.redirect('/employee');
});

module.exports = router;