const express = require('express');
const path = require('path');
const requestLogger = require('./middleware/logger');
const apiRoutes = require('./routes/apiRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(requestLogger);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', apiRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
});