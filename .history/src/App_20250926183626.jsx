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

	return (
		<div className='app'>
			<header className='app-header'>
				<h1>Rosie's Book Catalog</h1>
			</header>

			<main className='content'>
				<button
					className='card add-button'
					onClick={handleAddClick}
				>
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

				{/* Modal dialog */}
				<dialog id='add-dialog'>
					<h2>Add New Book</h2>
					<form onSubmit={handleCloseDialog}>
						<label htmlFor='Title'>
							Title
						</label>
						<input
							name='Title'
							placeholder='Title'
						/>
						<label htmlFor='Author'>
							Author
						</label>
						<input
							name='Author'
							placeholder='Author'
						/>
						<label htmlFor='Publisher'>
							Publisher
						</label>
						<input
							name='Publisher'
							placeholder='Publisher'
						/>
						<label htmlFor='Publication Year'>
							Publication Year
						</label>
						<input
							name='Publication Year'
							type='date'
							placeholder='Publication Year'
						/>
						<label htmlFor='Language'>
							Language
						</label>
						<input
							name='Language'
							placeholder='Language'
						/>
						<label htmlFor='Pages'>
							Pages
						</label>
						<input
							name='Pages'
							type='number'
							placeholder='Pages'
						/>
						<div className='modal-buttons'>
							<button
								type='submit'
								onClick={
									handleCloseDialog
								}
							>
								Submit
							</button>
						</div>
					</form>
				</dialog>
			</main>

			<footer className='app-footer'>
				<p>©Rosie Lee, 2025</p>
			</footer>
		</div>
	);
}
export default App;
