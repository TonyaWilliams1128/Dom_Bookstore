const API_URL = 'https://bookstore-api-six.vercel.app/books';

const bookForm = document.getElementById('book-form');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const bookList = document.getElementById('book-list');

// Load all books from the API
async function fetchBooks() {
  try {
    const API_URL = 'https://bookstore-api-six.vercel.app/api/books';
);
    const books = await res.json();
    bookList.innerHTML = '';
    books.forEach(displayBook);
  } catch (error) {
    console.error('Failed to fetch books:', error);
  }
}

// Display a single book in the list
function displayBook(book) {
  const li = document.createElement('li');
  li.className = 'bg-white p-4 rounded shadow flex justify-between items-center';
  li.innerHTML = `
    <div>
      <h3 class="font-semibold">${book.title}</h3>
      <p class="text-gray-600">by ${book.author}</p>
    </div>
    <button data-id="${book._id}" class="delete-btn text-red-500 hover:text-red-700">🗑️</button>
  `;
  bookList.appendChild(li);
}

// Add a new book
bookForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newBook = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBook),
    });
    const createdBook = await res.json();
    displayBook(createdBook);
    bookForm.reset();
  } catch (error) {
    console.error('Failed to add book:', error);
  }
});

// Delete a book
bookList.addEventListener('click', async (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.getAttribute('data-id');
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      e.target.closest('li').remove();
    } catch (error) {
      console.error('Failed to delete book:', error);
    }
  }
});

// Init
fetchBooks();
