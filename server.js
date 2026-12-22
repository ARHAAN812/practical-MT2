const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory employee store
let employees = [
  { id: 1, name: 'ARHAAN', role: 'cloud Engineer', salary: 85000 },
  { id: 2, name: 'LAKSHYA', role: 'Product Designer', salary: 78000 }
];
let nextId = 3;

// GET - Display all employee details
app.get('/employees', (req, res) => {
  res.json(employees);
});

// POST - Add a new employee
app.post('/employees', (req, res) => {
  const { name, role, salary } = req.body;

  if (!name || !role) {
    return res.status(400).json({ error: 'name and role are required' });
  }

  const newEmployee = {
    id: nextId++,
    name,
    role,
    salary: salary ?? null
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// PUT - Update employee details using employee ID
app.put('/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.status(404).json({ error: 'Employee not found' });
  }

  const { name, role, salary } = req.body;
  if (name !== undefined) employee.name = name;
  if (role !== undefined) employee.role = role;
  if (salary !== undefined) employee.salary = salary;

  res.json(employee);
});

// DELETE - Remove an employee record using employee ID
app.delete('/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = employees.findIndex((emp) => emp.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Employee not found' });
  }

  const [deleted] = employees.splice(index, 1);
  res.json({ message: 'Employee deleted', employee: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
