const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
let todos = [];
app.get('/api/todos', (req, res) => {
  res.json(todos);
});
app.post('/api/todos', (req, res) => {
  const todo = { id: Date.now(), text: req.body.text, completed: false };
  todos.push(todo);
  res.json(todo);
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});