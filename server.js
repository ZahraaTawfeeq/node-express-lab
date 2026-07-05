const express = require('express')
const app = express()

app.use(express.static('public'))

app.get('/test', (req, res) => {
    res.send('<p>Success!</p>')
})

app.get('/', (req, res) => {
    res.send('Welcome to my application Zahraa')
})

app.get('/about', (req, res) => {
    res.send('I am Zahraa.')
})

app.get('/home', (req, res) => {
    res.sendFile(__dirname + '/views/index.html')
})

app.get('/aboutMe', (req, res) => {
    res.sendFile(__dirname + '/views/about.html')
})

app.listen('3000', () => { console.log('App Works!') })