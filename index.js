const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

const users = [
  {id: 1, name: 'Sabana', email: 'sabana@gmail.com'},
  {id: 2, name: 'Sabnoor', email: 'sabnoor@gmail.com'},
  {id: 3, name: 'Sabila', email: 'sabila@gmail.com'},
]

app.get('/', (req, res) => {
  res.send('User management server is running')
})

app.get('/users', (req, res) => {
  res.send(users);
})

app.post('/users', (req, res) => {
  console.log('post api hitting')
  console.log(req.body);
  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);
  res.send(newUser);
})

app.listen(port, () => {
  console.log(`Server is running on PORT: ${port}`)
})



















// // middleware
// app.use(cors());
// const users = [
//   {id: 1, name: 'John', email: 'john@gmail.com'},
//   {id: 2, name: 'Alex', email: 'alex@gmail.com'},
//   {id: 3, name: 'Mike', email: 'mike@gmail.com'}
// ]

// app.get('/', (req, res) => {
//   res.send('User Management server is running')
// })

// app.get('/users', (req, res) => {
//   res.send(users);
// })

// app.post('/users', (req, res) => {
//   console.log('post api hitting');
//   console.log(req.body);
// })

// app.listen(port, () => {
//   console.log(`Server is running on PORT: ${port}`)
// })