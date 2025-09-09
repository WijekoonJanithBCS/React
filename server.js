const app = require('./app');
port = 3001;
const host = '127.0.0.1';

const server = app.listen(3001, '127.0.0.1' , () => {
    console.log('Server is running on port 3001');
});