// sets up the express app, same as the class project
let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

// route files
let indexRouter = require('../routes/index');
let workoutsRouter = require('../routes/workout');

let app = express();

// connects to mongodb atlas using the uri from config/db.js
const mongoose = require('mongoose');
let DB = require('./db');
mongoose.connect(DB.URI);
let mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
mongoDB.once('open', () => {
  console.log('Connected to MongoDB Atlas');
});

// view engine setup, pages are in the views folder
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
// lets us read the form with req.body
app.use(express.urlencoded({ extended: false })); 
app.use(cookieParser());
// css and js
app.use(express.static(path.join(__dirname, '../public')));
// bootstrap and font awesome
app.use(express.static(path.join(__dirname, '../node_modules')));

// which route file handles which url
app.use('/', indexRouter);
app.use('/workouts', workoutsRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;
