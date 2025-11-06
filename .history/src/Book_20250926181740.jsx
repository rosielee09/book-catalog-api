export default function Book({ title, price, image, link }) {
	const handleCardClick = (e) => {
		if (e.target.classList.contains("remove-btn")) {
			// remove the card
			e.currentTarget.remove();
		} else {
			// toggle highlight
			e.currentTarget.classList.toggle("selected");
		}
	};

	const handleRemove = (e) => {
		e.stopPropagation();
		e.currentTarget.parentNode.removeChild(e.currentTarget);
	};
	return (
		<div className='card book-card' onClick={handleCardClick}>
			<img src={image} alt={title} className='book-image' />
			<h3 className='book-title'>{title}</h3>
			<p className='book-price'> {price}</p>
			<a
				href={link}
				target='_blank'
				rel='noopener noreferrer'
				className='book-link'
				onClick={(e) => e.stopPropagation()}
			>
				Details
			</a>
			<button className='remove-btn' onClick={handleRemove}>
				Remove
			</button>
		</div>
	);
}
