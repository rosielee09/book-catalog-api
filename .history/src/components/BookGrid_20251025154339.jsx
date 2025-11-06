import Book from "./Book";

export default function BookGrid({ books, onSelect }) {
	if (books.length === 0) return <p>No books found.</p>;

	return (
		<div className='books-grid'>
			{books.map((book) => (
				<Book
					key={book.id}
					{...book}
					selected={!!book.selected}
					onSelect={onSelect}
				/>
			))}
		</div>
	);
}
