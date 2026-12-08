// Retrieves required HTML elements for display
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const button = document.getElementById('newQuoteBtn');

// Stores quotes in array upon fetch
let quotes = [];

// Fetches quotes from the online JSON file
fetch('https://mgungorchamp.github.io/mycat/quotes.json')
    .then(res => res.json()) // Converts response to a JavaScript object
    .then(data => {
        quotes = data // Sets array "quotes" to retrieved data,
        showRandomQuote() // then calls function on page load
    })

    .catch(err => {
        quoteText.textContent = 'Could not load quote.'; // Message shown on error
        console.error(err); // Prints actual error to console for debugging
    });

// Picks a random quote and updates text on the page
function showRandomQuote() {
    if (!quotes.length) return // Checks if quotes present
    const randomIndex = Math.floor(Math.random() * quotes.length); // Picks random quote from list
    const selected = quotes[randomIndex]; // Retrieves quote object from array

    quoteText.textContent = selected.quote // Updates page with quote,
    quoteAuthor.textContent = selected.author // and author
}

button.addEventListener("click", showRandomQuote) // Creates button which adds or resets quote.