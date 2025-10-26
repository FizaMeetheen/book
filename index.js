// 1. import json-server
const JSONServer = require('json-server')
const cors = require('cors') // import cors

// 2. create server for running json file
const BookShelf = JSONServer.create()

// 3. create middleware
const middleware = JSONServer.defaults()

// 4. define port to run the server
const PORT = process.env.PORT || 5000 

// 5. use middleware
BookShelf.use(middleware)

// Enable CORS for all routes
BookShelf.use(cors())

// 6. import db.json file
const router = JSONServer.router("db.json")

// 7. use router
BookShelf.use(router)

// 8. tell server to listen for client requests
BookShelf.listen(PORT, () => {
    console.log(`Book Shelf started at PORT number ${PORT}`);
})
