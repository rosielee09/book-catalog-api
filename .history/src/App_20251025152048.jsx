import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import Book from "./Book.jsx";
import "./App.css";

function App() {
	const [books, setBooks] = useState([]);
	const [formData, setFormData] = useState({
		id: null,
		title: "",
		author: "",
		publisher: "",
		year: "",
		language: "",
		pages: "",
		link: "",
	});
	const [filter, setFilter] = useState("");

	//Load books from localStorage when app starts
	useEffect(() => {
		const savedBooks =
			JSON.parse(localStorage.getItem("books")) || [];
		setBooks(savedBooks);
	}, []);

	// Save books to localStorage whenever they change
	useEffect(() => {
		localStorage.setItem("books", JSON.stringify(books));
	}, [books]);

	//Open & close modal
	function handleAddClick() {
		setFormData({
			id: null,
			title: "",
			author: "",
			publisher: "",
			year: "",
			language: "",
			pages: "",
			link: "",
		});
		document.querySelector("#book-dialog").showModal();
	}

	function handleCloseDialog() {
		document.querySelector("#book-dialog").close();
	}

	//Handle input
	function handleChange(e) {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	}

	// Add or Update book
	function handleSubmit(e) {
		e.preventDefault();
		if (!formData.title || !formData.author) {
			alert("Please enter at least a title and author.");
			return;
		}

		if (formData.id) {
			// Edit existing book
			setBooks((prev) =>
				prev.map((book) =>
					book.id === formData.id
						? { ...book, ...formData }
						: book
				)
			);
		} else {
			// Add new book
			const newBook = {
				id: nanoid(),
				...formData,
				image:
					formData.link ||
					"https://via.placeholder.com/150x200?text=Book",
				selected: false,
			};
			setBooks([...books, newBook]);
		}

		setFormData({
			id: null,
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

	// Select one book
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

	// Edit selected book
	function handleUpdateBook() {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to edit.");
			return;
		}
		setFormData(selectedBook);
		document.querySelector("#book-dialog").showModal();
	}

	//Filter by publisher or language
	const filteredBooks = books.filter((book) => {
		if (!filter) return true;
		return (
			book.publisher
				.toLowerCase()
				.includes(filter.toLowerCase()) ||
			book.language
				.toLowerCase()
				.includes(filter.toLowerCase())
		);
	});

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

					{/* Filter Input */}
					<div className='filter-box'>
						<input
							type='text'
							placeholder='Filter by publisher or language...'
							value={filter}
							onChange={(e) =>
								setFilter(
									e.target
										.value
								)
							}
						/>
					</div>
				</div>

				{/* Books Grid */}
				<div className='books-grid'>
					{filteredBooks.length > 0 ? (
						filteredBooks.map((book) => (
							<Book
								key={book.id}
								id={book.id}
								title={
									book.title
								}
								author={
									book.author
								}
								publisher={
									book.publisher
								}
								language={
									book.language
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
						<p>No books found.</p>
					)}
				</div>

				{/* Modal */}
				<dialog id='book-dialog'>
					<h2>
						{formData.id
							? "Edit Book"
							: "Add New Book"}
					</h2>
					<form
						onSubmit={handleSubmit}
						className='modal-form'
					>
						{[
							"title",
							"author",
							"publisher",
							"year",
							"language",
							"pages",
							"link",
						].map((field) => (
							<div
								className='form-row'
								key={field}
							>
								<label
									htmlFor={
										field
									}
								>
									{field
										.charAt(
											0
										)
										.toUpperCase() +
										field.slice(
											1
										)}
								</label>
								<input
									id={
										field
									}
									name={
										field
									}
									value={
										formData[
											field
										] ||
										""
									}
									onChange={
										handleChange
									}
									type={
										field ===
											"year" ||
										field ===
											"pages"
											? "number"
											: "text"
									}
									placeholder={
										field
									}
								/>
							</div>
						))}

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
