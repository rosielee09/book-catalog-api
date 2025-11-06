import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import Book from "./components/Book";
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
	const [filterType, setFilterType] = useState("all"); // New dropdown state
	const [isDialogOpen, setIsDialogOpen] = useState(false);

	// Load from localStorage once
	useEffect(() => {
		const saved = JSON.parse(localStorage.getItem("books")) || [];
		// Reset selected to false
		setBooks(saved.map((b) => ({ ...b, selected: false })));
	}, []);

	// Save to localStorage whenever books change
	useEffect(() => {
		// Exclude `selected` when saving
		const booksToSave = books.map(({ selected, ...b }) => b);
		localStorage.setItem("books", JSON.stringify(booksToSave));
	}, [books]);

	// Select / toggle a book
	const handleSelectBook = (id) => {
		setBooks((prev) =>
			prev.map((b) =>
				b.id === id
					? { ...b, selected: !b.selected }
					: { ...b, selected: false }
			)
		);
	};

	// Open modal for adding new book
	const handleAddClick = () => {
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
		setIsDialogOpen(true);
	};

	// Open modal for editing selected book
	const handleEditBook = () => {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to edit.");
			return;
		}
		setFormData({ ...selectedBook });
		setIsDialogOpen(true);
	};

	// Delete selected book
	const handleDeleteBook = () => {
		const selectedBook = books.find((b) => b.selected);
		if (!selectedBook) {
			alert("Please select a book to delete.");
			return;
		}
		setBooks((prev) =>
			prev.filter((b) => b.id !== selectedBook.id)
		);
	};

	// Modal form submit (add or update)
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!formData.title || !formData.author) {
			alert("Please enter at least a title and author.");
			return;
		}

		if (formData.id) {
			// Update existing book
			setBooks((prev) =>
				prev.map((b) =>
					b.id === formData.id
						? {
								...b,
								...formData,
								selected: false,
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
				...formData,
				id: nanoid(),
				selected: false,
				image:
					formData.link ||
					"https://via.placeholder.com/150x200?text=Book",
			};
			setBooks((prev) => [...prev, newBook]);
		}

		setIsDialogOpen(false);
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

	// Close modal
	const handleCloseDialog = () => {
		setIsDialogOpen(false);
	};

	// Filter books based on type and input
	const filteredBooks = books.filter((b) => {
		if (!filter) return true;

		if (filterType === "publisher") {
			return b.publisher
				?.toLowerCase()
				.includes(filter.toLowerCase());
		} else if (filterType === "language") {
			return b.language
				?.toLowerCase()
				.includes(filter.toLowerCase());
		} else {
			// "all" option
			return (
				b.publisher
					?.toLowerCase()
					.includes(filter.toLowerCase()) ||
				b.language
					?.toLowerCase()
					.includes(filter.toLowerCase())
			);
		}
	});

	return (
		<div className='app'>
			<header className='app-header'>
				<h1>📚 Rosie’s Book Catalog</h1>
			</header>

			<main className='content'>
				<div className='left-column'>
					{/* Filter box with dropdown */}
					<div className='filter-box'>
						<select
							value={filterType}
							onChange={(e) =>
								setFilterType(
									e.target
										.value
								)
							}
							className='filter-select'
						>
							<option value='all'>
								All
							</option>
							<option value='publisher'>
								Publisher
							</option>
							<option value='language'>
								Language
							</option>
						</select>
						<input
							type='text'
							placeholder={`Filter by ${
								filterType ===
								"all"
									? "publisher or language"
									: filterType
							}...`}
							value={filter}
							onChange={(e) =>
								setFilter(
									e.target
										.value
								)
							}
						/>
					</div>

					<button
						className='add-button'
						onClick={handleAddClick}
					>
						+ Add
					</button>

					<div className='action-buttons'>
						<button
							className='edit-button'
							onClick={handleEditBook}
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
					{filteredBooks.length > 0 ? (
						filteredBooks.map((book) => (
							<Book
								key={book.id}
								{...book}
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

				{isDialogOpen && (
					<dialog id='book-dialog' open>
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
									key={
										field
									}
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
										type={
											field ===
												"year" ||
											field ===
												"pages"
												? "number"
												: "text"
										}
										value={
											formData[
												field
											] ||
											""
										}
										onChange={(
											e
										) =>
											setFormData(
												{
													...formData,
													[field]: e
														.target
														.value,
												}
											)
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
				)}
			</main>

			<footer className='app-footer'>
				<p>© Rosie Lee, 2025</p>
			</footer>
		</div>
	);
}
