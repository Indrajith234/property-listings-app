require('dotenv').config();
const express = require('express');
const cors = require('cors');
const propertiesRouter = require('./routes/properties');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/properties', propertiesRouter);
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
