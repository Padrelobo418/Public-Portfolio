// TODO: Cache the booksList and addBooksButton elements
// TODO: Create an event listener for the addBooksButton to add a new book to the booksList
// Use a Document Fragment to append the following list of books efficiently: ['Exciting Space Adventures', 'Mystical Fantasy Quests', 'Historical Time Travels']
// Create a new list item element for each book
// Set the text content to an exciting book title from the list
// Append the fragment to the booksList to update the DOM efficiently
let bookList = document.getElementById("booksList");
let addBook = document.getElementById("addBooks");
const bookArray = ['Exciting Space Adventures', 'Mystical Fantasy Quests', 'Historical Time Travels'];

function addBooksHandler() {
    let fragment = document.createDocumentFragment();
    for (i = 0; i < bookArray.length; i++) {
        let newBook = document.createElement("li");
        newBook.innerText = bookArray[i];
        fragment.appendChild(newBook);
    }
    bookList.appendChild(fragment);
    addBook.removeEventListener("click", addBooksHandler);
    addBook.textContent = "Showing all books";
}
addBook.addEventListener("click", addBooksHandler);
