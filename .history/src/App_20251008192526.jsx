import { useState } from "react";
import { nanoid } from "nanoid";
import Book from "./Book.jsx";
import "./App.css";

function App() {
	const [books, setBooks] = useState([]);
	const [formData, setFormData] = useState({
		title: "",
		author: "",
		publisher: "",
		year: "",
		language: "",
		pages: "",
		link: "",
	});

	// Open modal
	function handleAddClick() {
		document.querySelector("#add-dialog").showModal();
	}

	// Close modal
	function handleCloseDialog() {
		document.querySelector("#add-dialog").close();
	}

	// Update form data
	function handleChange(e) {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	}

	// Add new book (only use title, author, link, selected)
	function handleSubmit(e) {
		e.preventDefault();

		if (!formData.title || !formData.author) {
			alert("Please enter at least a title and author.");
			return;
		}

		const newBook = {
			id: nanoid(),
			title: formData.title,
			author: formData.author,
			link: formData.link || "#",
			image:
				formData.link ||
				"https://via.placeholder.com/150x200?text=Book",
			selected: false,
		};

		setBooks([...books, newBook]);
		setFormData({
			title: "",
			author: "",
			publisher: "",
			year: "",
			language: "",
			pages: "",
			link: "",
		});
		handleCloseDialog();
	}

	// Toggle book selection (only one at a time)
	function handleSelectBook(id) {
		setBooks((prevBooks) =>
			prevBooks.map((book) => ({
				...book,
				selected:
					book.id === id ? !book.selected : false,
			}))
		);
	}

	// Delete selected book
	function handleDeleteBook() {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to delete.");
			return;
		}
		setBooks(books.filter((b) => b.id !== selectedBook.id));
	}

	// Placeholder for future update feature
	function handleUpdateBook() {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to update.");
			return;
		}
		alert("Update feature coming soon!");
	}

	return (
		<div className='app'>
			<header className='app-header'>
				<h1>Rosie's Book Catalog</h1>
			</header>

			<main className='content'>
				<div className='left-column'>
					<button
						className='add-button'
						onClick={handleAddClick}
					>
						+ Add
					</button>

					<div className='action-buttons'>
						<button
							className='update-button'
							onClick={
								handleUpdateBook
							}
						>
							Edit
						</button>
						<button
							className='delete-button'
							onClick={
								handleDeleteBook
							}
						>
							Delete
						</button>
					</div>
				</div>

				<div className='books-grid'>
					{books.length > 0 ? (
						books.map((book) => (
							<Book
								key={book.id}
								id={book.id}
								title={
									book.title
								}
								author={
									book.author
								}
								image={
									book.image
								}
								link={book.link}
								selected={
									book.selected
								}
								onSelect={
									handleSelectBook
								}
							/>
						))
					) : (
						<p>No books added yet.</p>
					)}
				</div>

				{/* Modal dialog */}
				<dialog id='add-dialog'>
					<h2>Add New Book</h2>
					<form
						onSubmit={handleSubmit}
						className='modal-form'
					>
						<div className='form-row'>
							<label htmlFor='title'>
								Title
							</label>
							<input
								id='title'
								name='title'
								value={
									formData.title
								}
								onChange={
									handleChange
								}
								placeholder='Book title'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='author'>
								Author
							</label>
							<input
								id='author'
								name='author'
								value={
									formData.author
								}
								onChange={
									handleChange
								}
								placeholder='Author name'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='publisher'>
								Publisher
							</label>
							<input
								id='publisher'
								name='publisher'
								value={
									formData.publisher
								}
								onChange={
									handleChange
								}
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
								value={
									formData.year
								}
								onChange={
									handleChange
								}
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
								value={
									formData.language
								}
								onChange={
									handleChange
								}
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
								value={
									formData.pages
								}
								onChange={
									handleChange
								}
								placeholder='Pages'
							/>
						</div>

						<div className='form-row'>
							<label htmlFor='link'>
								Url Link (cover
								image)
							</label>
							<input
								id='link'
								name='link'
								value={
									formData.link
								}
								onChange={
									handleChange
								}
								placeholder='e.g. https://example.com'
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
