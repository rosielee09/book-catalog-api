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
}) {
	function handleClick() {
		onSelect(id);
	}

	return (
		<div
			className={`card book-card ${
				selected ? "selected" : ""
			}`}
			onClick={handleClick}
		>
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

				{/* Optional info */}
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

				{/* Optional link */}
				{link && (
					<a
						href={link}
						target='_blank'
						rel='noopener noreferrer'
						className='book-link'
						onClick={(e) =>
							e.stopPropagation()
						} // Prevent select toggle when clicking link
					>
						View Book
					</a>
				)}
			</div>
		</div>
	);
}
