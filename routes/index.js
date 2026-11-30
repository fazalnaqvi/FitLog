// routes for the normal pages 
let express = require('express');
let router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Home' });
});
router.get('/home', function (req, res, next) {
  res.render('index', { title: 'Home' });
});

/* GET About page. */
router.get('/about', function (req, res, next) {
  res.render('about', { title: 'About' });
});

module.exports = router;
