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

	// ✅ Load books from localStorage
	useEffect(() => {
		const savedBooks =
			JSON.parse(localStorage.getItem("books")) || [];
		setBooks(savedBooks);
	}, []);

	// ✅ Save books to localStorage
	useEffect(() => {
		localStorage.setItem("books", JSON.stringify(books));
	}, [books]);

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

	function handleChange(e) {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	}

	// ✅ Add or Edit
	function handleSubmit(e) {
		e.preventDefault();

		if (!formData.title || !formData.author) {
			alert("Please enter at least a title and author.");
			return;
		}

		if (formData.id) {
			// ✏️ EDIT existing book
			setBooks((prev) =>
				prev.map((book) =>
					book.id === formData.id
						? {
								...book,
								...formData,
								image:
									formData.link ||
									book.image ||
									"https://via.placeholder.com/150x200?text=Book",
						  }
						: book
				)
			);
		} else {
			// ➕ ADD new book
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

		// Reset and close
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

	function handleSelectBook(id) {
		setBooks((prevBooks) =>
			prevBooks.map((book) => ({
				...book,
				selected:
					book.id === id ? !book.selected : false,
			}))
		);
	}

	function handleDeleteBook() {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to delete.");
			return;
		}
		setBooks(books.filter((b) => b.id !== selectedBook.id));
	}

	function handleUpdateBook() {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to edit.");
			return;
		}
		// ✅ Keep ID when editing
		setFormData({ ...selectedBook });
		document.querySelector("#book-dialog").showModal();
	}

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

				{/* 🪟 Modal */}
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
