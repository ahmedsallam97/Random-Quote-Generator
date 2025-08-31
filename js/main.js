var quotes = [
  {
    text: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
  },
  { text: "So many books, so little time.", author: "Frank Zappa" },
  {
    text: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero",
  },
  {
    text: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost",
  },
  {
    text: "If you tell the truth, you don't have to remember anything.",
    author: "Mark Twain",
  },
  {
    text: "Without music, life would be a mistake.",
    author: "Friedrich Nietzsche",
  },
  {
    text: "It is better to be hated for what you are than to be loved for what you are not.",
    author: "André Gide",
  },
  {
    text: "We accept the love we think we deserve.",
    author: "Stephen Chbosky",
  },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
];

var quote = document.getElementById("quote");
var author = document.getElementById("author");
var lastIndex = -1;

function generateQuote() {
  var randomIndex = Math.floor(Math.random() * quotes.length);

  while (randomIndex === lastIndex && quotes.length > 1) {
    randomIndex = Math.floor(Math.random() * quotes.length);
  }

  var randomQuote = quotes[randomIndex];
  quote.textContent = randomQuote.text;
  author.textContent = `- ${randomQuote.author}`;

  lastIndex = randomIndex;
}
