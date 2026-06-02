import dotenv from 'dotenv'
import cors from 'cors'

import app from './index.js'

const PORT =  process.env.PORT || 3000

app.listen('Server listening on port : ',PORT)