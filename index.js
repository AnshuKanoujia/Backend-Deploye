require('dotenv').config()
const express = require('express')
const app = express()

const port = 9000

app.get('/', (req, res) => {
  // res.send('hello world Annie')
})

app.get('/', (req, res) => {
  res.send('Hello Annie Choudhary!')
})

app.get('/twitter', (req, res) => {
  res.send('anshukanoujiadotcom')
})

app.get('/login', (req, res)=> {
  res.send('<h1> Please login again chai and code </h1>')
})

app.get('/youtube', (req, res) => {
  res.send('<h2>Chai aur code!</h2>')
})

app.listen(process.env.PORT, ()=> {
  console.log(`Example app listening on port ${port}`)
})

// app.listen(9000)
// console.log("Hello Annie!");