// mongodb://localhost:27017/MyDataBase25032026
require("dotenv").config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const bodyParser = require('body-parser');
const MyCon = require("./DatabaseConnection/MyDbConnection");
const cors = require('cors')


var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');
var AdminRoutes = require("./routes/AdminRoutes");
var BookingRoutes = require("./routes/BookingRoutes");
var BrandRoutes = require("./routes/BrandRoutes");
var ContactInfoRoutes = require("./routes/ContactInfoRoutes");
var ContactQueryRoutes = require("./routes/ContactQueryRoutes");
var PageRoutes = require("./routes/PageRoutes");
var SubscriberRoutes = require("./routes/SubscriberRoutes");
var TestimonialsRoutes = require("./routes/TestimonialsRoutes");
var UserRoutes = require("./routes/UserRoutes");
var VehiclesRoutes = require("./routes/VehiclesRoutes");

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));



// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded())
// parse application/json
app.use(bodyParser.json())

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())

// Routing
app.use('/', indexRouter);
// app.use('/users', usersRouter);
app.use("/api/admins", AdminRoutes);
app.use("/api/bookings", BookingRoutes);
app.use("/api/brands", BrandRoutes);
app.use("/api/contactinfos", ContactInfoRoutes);
app.use("/api/contactqueries", ContactQueryRoutes);
app.use("/api/pages", PageRoutes);
app.use("/api/subscribers", SubscriberRoutes);
app.use("/api/testimonials", TestimonialsRoutes);
app.use("/api/users", UserRoutes);
app.use("/api/vehicles", VehiclesRoutes);

app.use("/uploads", express.static(path.join(__dirname, "public/uploads"))); // ✅ IMPORTANT

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

// db connection
MyCon();

module.exports = app;
