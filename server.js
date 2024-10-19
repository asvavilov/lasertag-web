const
  express = require('express'),
  serveStatic = require('serve-static'),
  path = require('path'),
  port = process.env.PORT || 3002

const app = express()

app.use('/ronin-bot-app/', serveStatic(path.join(__dirname, 'dist/spa')))
//app.use('/ronin-bot-app/', express.static(path.join(__dirname, 'dist/spa')))
app.listen(port)
