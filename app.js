const express = require("express");
const { engine } = require("express-handlebars");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.engine('handlebars', engine({
  defaultLayout: 'main',              
  extname: '.hbs',             
  partialsDir: ['views/partials/'],   
  helpers: {
    section: function(name, options) {
      if (!this._sections) this._sections = {};
      this._sections[name] = options.fn(this);
      return null;
    }
  }
}));

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(__dirname + '/public'))

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
