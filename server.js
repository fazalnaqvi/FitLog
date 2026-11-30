#!/usr/bin/env node

// starts the server this is the file that runs when you start with npm

// loads the .env file so MONGO_URI works, has to be first
// quiet stops it from printing a message every time
require('dotenv').config({ quiet: true });

var app = require('./config/app');
var debug = require('debug')('fitlog:server');
var http = require('http');

// uses the port render gives us, or 3000 
var port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

// makes the server and starts it
var server = http.createServer(app);
server.listen(port);
server.on('error', onError);
server.on('listening', onListening);

// makes sure the port is a real number
function normalizePort(val) {
  var port = parseInt(val, 10);

  if (isNaN(port)) {
    return val;
  }

  if (port >= 0) {
    return port;
  }

  return false;
}

// runs if the server cant start
function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  var bind = typeof port === 'string'
    ? 'Pipe ' + port
    : 'Port ' + port;

  switch (error.code) {
    case 'EACCES':
      // the port needs admin permission
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
      break;
    case 'EADDRINUSE':
      // something is already using the port (maybe the app is already running)
      console.error(bind + ' is already in use');
      process.exit(1);
      break;
    default:
      throw error;
  }
}

// prints a message once the server is running
function onListening() {
  var addr = server.address();
  var bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  debug('Listening on ' + bind);
  console.log('FitLog is running on ' + bind);
}
