var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  <% if (hasView) { %>
  res.render('index', { title: 'Express' });
  <% } else { %>
  res.send('Express');
  <% } %>
});

module.exports = router;
