import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import Book from "./Book";
import "./App.css";

export default function App() {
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

	// Load from localStorage
	useEffect(() => {
		const saved = JSON.parse(localStorage.getItem("books")) || [];
		setBooks(saved.map((b) => ({ ...b, selected: false }))); // Ensure selected exists
	}, []);

	// Save to localStorage
	useEffect(() => {
		localStorage.setItem("books", JSON.stringify(books));
	}, [books]);

	// Open dialog for add or edit
	const openDialog = (isNew = true) => {
		if (isNew) {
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
		}
		document.getElementById("book-dialog").showModal();
	};

	const closeDialog = () => {
		document.getElementById("book-dialog").close();
	};

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	// Toggle select/deselect one book only
	const handleSelectBook = (id) => {
		setBooks((prevBooks) =>
			prevBooks.map((b) =>
				b.id === id
					? { ...b, selected: !b.selected }
					: { ...b, selected: false }
			)
		);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!formData.title || !formData.author) {
			alert("Please enter at least a title and author.");
			return;
		}

		if (formData.id) {
			// Edit existing
			setBooks((prevBooks) =>
				prevBooks.map((b) =>
					b.id === formData.id
						? {
								...b,
								...formData,
								selected: false, // clear selection after edit
								image:
									formData.link ||
									b.image ||
									"https://via.placeholder.com/150x200?text=Book",
						  }
						: b
				)
			);
		} else {
			// Add new book
			const newBook = {
				id: nanoid(),
				...formData,
				selected: false,
				image:
					formData.link ||
					"https://via.placeholder.com/150x200?text=Book",
			};
			setBooks((prevBooks) => [...prevBooks, newBook]);
		}

		closeDialog();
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
	};

	const handleEditBook = () => {
		const selected = books.find((b) => b.selected);
		if (!selected) {
			alert("Please select a book to edit.");
			return;
		}
		setFormData({ ...selected }); // Preserve id for editing
		openDialog(false);
	};

	const handleDeleteBook = () => {
		const selected = books.find((b) => b.selected);
		if (!selected) {
			alert("Please select a book to delete.");
			return;
		}
		setBooks(books.filter((b) => b.id !== selected.id));
	};

	const filteredBooks = books.filter((b) => {
		if (!filter) return true;
		return (
			b.publisher
				?.toLowerCase()
				.includes(filter.toLowerCase()) ||
			b.language?.toLowerCase().includes(filter.toLowerCase())
		);
	});

	return (
		<div className='app'>
			<header className='app-header'>
				<h1>📚 Rosie’s Book Catalog</h1>
			</header>

			<main className='content'>
				<div className='left-column'>
					<button
						onClick={() => openDialog(true)}
						className='add-button'
					>
						+ Add
					</button>

					<div className='action-buttons'>
						<button
							onClick={handleEditBook}
						>
							Edit
						</button>
						<button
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
									!!book.selected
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
								key={field}
								className='form-row'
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
									closeDialog
								}
							>
								Cancel
							</button>
						</div>
					</form>
				</dialog>
			</main>

			<footer className='app-footer'>
				<p>© Rosie Lee, 2025</p>
			</footer>
		</div>
	);
}
