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
					<form
						onSubmit={handleCloseDialog}
						className='modal-form'
					>
						<div className='form-row'>
							<label htmlFor='title'>
								Title
							</label>
							<input
								id='title'
								name='title'
								placeholder='Title'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='author'>
								Author
							</label>
							<input
								id='author'
								name='author'
								placeholder='Author'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='publisher'>
								Publisher
							</label>
							<input
								id='publisher'
								name='publisher'
								placeholder='Publisher'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='year'>
								Publication Year
							</label>
							<input
								id='year'
								name='year'
								type='number'
								placeholder='Publication Year'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='language'>
								Language
							</label>
							<input
								id='language'
								name='language'
								placeholder='Language'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='pages'>
								Pages
							</label>
							<input
								id='pages'
								name='pages'
								type='number'
								placeholder='Pages'
							/>
						</div>

						<div className='modal-buttons'>
							<button type='submit'>
								Save
							</button>
							<button
								type='button'
								onClick={
									handleCloseDialog
								}
							>
								Cancel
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
