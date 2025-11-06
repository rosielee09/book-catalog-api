import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import BookGrid from "./components/BookGrid";
import BookForm from "./components/BookForm";
import FilterBox from "./components/FilterBox";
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
	const [isDialogOpen, setIsDialogOpen] = useState(false);

	// Load from localStorage
	useEffect(() => {
		const saved = JSON.parse(localStorage.getItem("books")) || [];
		setBooks(saved.map((b) => ({ ...b, selected: false })));
	}, []);

	// Save to localStorage
	useEffect(() => {
		localStorage.setItem("books", JSON.stringify(books));
	}, [books]);

	const handleSelectBook = (id) => {
		setBooks((prev) =>
			prev.map((b) =>
				b.id === id
					? { ...b, selected: !b.selected }
					: { ...b, selected: false }
			)
		);
	};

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

	const handleEditBook = () => {
		const selected = books.find((b) => b.selected);
		if (!selected) {
			alert("Please select a book to edit.");
			return;
		}
		setFormData({ ...selected });
		setIsDialogOpen(true);
	};

	const handleDeleteBook = () => {
		const selected = books.find((b) => b.selected);
		if (!selected) {
			alert("Please select a book to delete.");
			return;
		}
		setBooks(books.filter((b) => b.id !== selected.id));
	};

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

	const handleCloseDialog = () => setIsDialogOpen(false);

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
						onClick={handleAddClick}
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
					<FilterBox
						filter={filter}
						setFilter={setFilter}
					/>
				</div>

				<BookGrid
					books={filteredBooks}
					onSelect={handleSelectBook}
				/>

				{isDialogOpen && (
					<BookForm
						formData={formData}
						setFormData={setFormData}
						onSubmit={handleSubmit}
						onClose={handleCloseDialog}
					/>
				)}
			</main>

			<footer className='app-footer'>
				<p>© Rosie Lee, 2025</p>
			</footer>
		</div>
	);
}
