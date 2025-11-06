// src/components/BookDetails.jsx

import { useState, useEffect } from "react";

export default function BookDetails({ book, onClose }) {
	const [similarBooks, setSimilarBooks] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	useEffect(() => {
		// Don't fetch if there's no book
		if (!book) return;

		const fetchSimilarBooks = async () => {
			setIsLoading(true);
			setError(null);

			// --- THIS IS THE CORRECTED QUERY LOGIC ---
			const queryParts = [book.title];

			if (book.author) {
				queryParts.push(book.author);
			}
			if (book.publisher) {
				queryParts.push(book.publisher);
			}

			const query = encodeURIComponent(queryParts.join(" "));
			// --- END OF CORRECTED LOGIC ---

			// This URL MUST start with /api/
			const url = `/api/1.0/search/${query}`;

			try {
				const res = await fetch(url);
				if (!res.ok) {
					throw new Error(
						"Failed to fetch similar books."
					);
				}
				const data = await res.json();

				const filteredBooks = (data.books || []).filter(
					(b) =>
						b.title.toLowerCase() !==
						book.title.toLowerCase()
				);

				setSimilarBooks(filteredBooks);
			} catch (err) {
				setError(err.message);
			} finally {
				setIsLoading(false);
			}
		};

		fetchSimilarBooks();
	}, [book]);

	// Render a loading state while fetching
	const renderSimilarBooks = () => {
		if (isLoading) return <p>Loading similar books...</p>;
		if (error) return <p>Error: {error}</p>;
		if (similarBooks.length === 0)
			return <p>No similar books found.</p>;

		return (
			<div className='similar-books-grid'>
				{similarBooks.slice(0, 5).map(
					(
						b // Show top 5
					) => (
						<div
							key={b.isbn13}
							className='similar-book-card'
						>
							<img
								src={b.image}
								alt={b.title}
							/>
							<p>{b.title}</p>
						</div>
					)
				)}
			</div>
		);
	};

	// Main component render
	return (
		<div className='book-details-view'>
			<button onClick={onClose} className='back-button'>
				← Back to Catalog
			</button>

			<div className='book-details-content'>
				<img
					src={
						book.image ||
						"https://via.placeholder.com/150x200?text=Book"
					}
					alt={book.title}
					className='book-details-image'
				/>
				<div className='book-details-info'>
					<h2>{book.title}</h2>
					<p>
						<strong>Author:</strong>{" "}
						{book.author || "N/A"}
					</p>
					<p>
						<strong>Publisher:</strong>{" "}
						{book.publisher || "N/A"}
					</p>
					<p>
						<strong>Year:</strong>{" "}
						{book.year || "N/A"}
					</p>
					<p>
						<strong>Language:</strong>{" "}
						{book.language || "N/A"}
					</p>
					<p>
						<strong>Pages:</strong>{" "}
						{book.pages || "N/A"}
					</p>
				</div>
			</div>

			<div className='similar-books-section'>
				<h3>Similar Books</h3>
				{renderSimilarBooks()}
			</div>
		</div>
	);
}
