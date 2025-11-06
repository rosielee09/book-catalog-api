export default function FilterBox({ filter, setFilter }) {
	return (
		<div className='filter-box'>
			<input
				type='text'
				placeholder='Filter by publisher or language...'
				value={filter}
				onChange={(e) => setFilter(e.target.value)}
			/>
		</div>
	);
}
