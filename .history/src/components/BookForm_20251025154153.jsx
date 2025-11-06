export default function BookForm({ formData, setFormData, onSubmit, onClose }) {
	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	return (
		<dialog id='book-dialog' open>
			<h2>{formData.id ? "Edit Book" : "Add New Book"}</h2>
			<form onSubmit={onSubmit} className='modal-form'>
				{[
					"title",
					"author",
					"publisher",
					"year",
					"language",
					"pages",
					"link",
				].map((field) => (
					<div key={field} className='form-row'>
						<label htmlFor={field}>
							{field
								.charAt(0)
								.toUpperCase() +
								field.slice(1)}
						</label>
						<input
							id={field}
							name={field}
							value={
								formData[
									field
								] || ""
							}
							onChange={handleChange}
							type={
								field ===
									"year" ||
								field ===
									"pages"
									? "number"
									: "text"
							}
							placeholder={field}
						/>
					</div>
				))}

				<div className='modal-buttons'>
					<button type='submit'>Save</button>
					<button type='button' onClick={onClose}>
						Cancel
					</button>
				</div>
			</form>
		</dialog>
	);
}
