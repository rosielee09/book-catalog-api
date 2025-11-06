import Book from "./Book.jsx";
import books from "../data/books.json";

function App() {

	// Open modal
  function handleAddClick() {
    const dialog = document.querySelector("#add-dialog");
    dialog.showModal();
  }

    // Close modal
  function handleCloseDialog() {
    document.querySelector("#add-dialog").close();
  }

   // Toggle highlight on click
    card.addEventListener("click", () => {
      card.classList.toggle("selected");
    });

    // Remove button
    card.querySelector(".remove-btn").addEventListener("click", (e) => {
      e.stopPropagation(); // prevent toggle
      card.remove();
    });

    return card;
}

	return (
		<div className='app'>
			<header className='app-header'>
				<h1>Rosie's Book Catalog</h1>
			</header>

			<main className='content'>
				<button className='card add-button' onClick={handleAddClick}>
					+ Add
				</button>

				<div className='books-grid'>
					{books.length > 0 ? (
						books.map((book) => (
							<Book
								key={
									book.isbn13
								}
								title={
									book.title
								}
								price={
									book.price
								}
								image={
									book.image
								}
								link={book.url}
							/>
						))
					) : (
						<p>Loading books...</p>
					)}
				</div>
			</main>

			<footer className='app-footer'>
				<p>©Rosie Lee, 2025</p>
			</footer>
		</div>
	);
}

export default App;
