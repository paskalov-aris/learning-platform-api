var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const indexRouter = require('./routes/index');
const coursesRouter = require('./routes/courses');
const enrollmentsRouter = require('./routes/enrollments');
const lessonsRouter = require('./routes/lessons');
const quizzesRouter = require('./routes/quizzes');
const certificatesRouter = require('./routes/certificates');
const leaderboardRouter = require('./routes/leaderboard');
const recommendationsRouter = require('./routes/recommendations');
var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/enrollments', enrollmentsRouter);
app.use('/api/lessons', lessonsRouter);
app.use('/api/quizzes', quizzesRouter);
app.use('/api/certificates', certificatesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/recommendations', recommendationsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  res.status(404).json({ error: 'Not found' });
});

// error handler
app.use(function(err, req, res, next) {
  res.status(err.status || 500).json({ 
    error: err.message,
    stack: req.app.get('env') === 'development' ? err.stack : undefined
  });
});

module.exports = app;
