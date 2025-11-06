export default function Book({
	id,
	title,
	author,
	publisher,
	language,
	image,
	link,
	selected,
	onSelect,
	onViewDetails, // <-- NEW PROP
	loan,
}) {
	const handleClick = () => {
		onSelect(id);
	};

	// NEW HANDLER
	const handleViewDetailsClick = (e) => {
		// Stop the click from bubbling up to the card's onSelect
		e.stopPropagation();
		onViewDetails(id);
	};

	return (
		<div
			className={`card book-card ${
				selected ? "selected" : ""
			}`}
			onClick={handleClick}
		>
			{loan && <div className='loan-status-tag'>Loaned</div>}
			<img
				src={
					image ||
					"https://via.placeholder.com/150x200?text=Book"
				}
				alt={title}
				className='book-image'
			/>
			<div className='book-info'>
				<h3 className='book-title'>{title}</h3>
				<p className='book-author'>by {author}</p>
				{publisher && (
					<p className='book-meta'>
						Publisher: {publisher}
					</p>
				)}
				{language && (
					<p className='book-meta'>
						Language: {language}
					</p>
				)}

				{/* --- NEW BUTTON --- */}
				<button
					className='details-button'
					onClick={handleViewDetailsClick}
				>
					View Details
				</button>
			</div>
		</div>
	);
}
