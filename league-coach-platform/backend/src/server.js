require('dotenv').config()
const createApp = require('./app')

const PORT = process.env.PORT || 4000
const app = createApp()

app.listen(PORT, () => {
  console.log(`League coach platform backend running on port ${PORT}`)
})
