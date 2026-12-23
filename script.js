const myLibrary = [];

function Book(title, author, id) {
  // Constructor
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
}

function addBookToLibrary(title, author) {
  // Create a book and store it in the array
  this.id = crypto.randomUUID();

  const book = new Book(title, author, id);
  
  library.push(book);
}

function showAllBooks() {
    const newRow = document.createElement("tr");
    newRow.setAttribute("data-id", `${library[index].id}`);
    tableBody.append(newRow);

    const title = document.createElement("td");
    title.textContent = library[index].title;
    newRow.append(title);

    const author = document.createElement("td");
    author.textContent = library[index].author;
    newRow.append(author);
}
