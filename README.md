# Revamped Yellowstone Gallery

## Name: 
Daniel Gabe

## Desc:
My old Yellowstone Gallery page, except very heavily revamped. 

## Features: 
- Gallery dynamically generated via JSON
- Custom Favorites page
- Contact form which correctly handles inputs and displays information.

## Implementation:
Summary of features and how course concepts are demonstrated:

- Html: 
Semantic elements used across all pages with HTML elements when needed, four pages total are used.
- CSS: 
all HTML pages use styles.css, flexbox, are responsive to screen size, and consistent in layout.
- JavaScript: 
Both .js files, and contact.html and sent.html all use varying functions, all including correct usage of functions, arrays, objects, loops, and conditionals. 
User input responds to clicks for favorites and submissions in contact.html, as well as required types for form submission.
Both of the gallery files dynamically generate themselves via DOM manipulation from data.json.
contact.html stores data via localStorage and displays it on sent.html, essentially all code management occuring within validation.js. Prevents wrongful inputs and displays custom error messages whenever needed.
JSON is used for gallery creation and favoriting; LocalStorage used to add and remove favorite items to favorites.html and update the button, as well as to store and retrieve user input for the contact form.
