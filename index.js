const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
const users = [
  {id: 1, name: 'John', email: 'john@gmail.com'},
  {id: 2, name: 'Alex', email: 'alex@gmail.com'},
  {id: 3, name: 'Mike', email: 'mike@gmail.com'}
]

app.get('/', (req, res) => {
  res.send('User Management server is running')
})

app.get('/users', (req, res) => {
  res.send(users);
})

app.post('/users', (req, res) => {
  console.log('post api hitting');
  console.log(req.body);
})

app.listen(port, () => {
  console.log(`Server is running on PORT: ${port}`)
})