import Book from "./Book.jsx";
import books from "../data/books.json";

function App() {
	return (
		<div className='app'>
			<header className='app-header'>
				<h1>Rosie's Book Catalog</h1>
			</header>

			<main className='content'>
				<button className='card add-button'>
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
