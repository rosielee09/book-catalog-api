import { useState } from "react";

export default function LoanManager({ books, onLoan, onBack }) {
	const [borrower, setBorrower] = useState("");
	const [bookId, setBookId] = useState(
		books.find((b) => !b.loan)?.id || ""
	);
	const [weeks, setWeeks] = useState(1);

	const availableBooks = books.filter((b) => !b.loan);
	const loanedBooks = books.filter((b) => b.loan);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!borrower.trim() || !bookId) return;
		const w = Math.max(1, Math.min(4, Number(weeks) || 1));
		onLoan(bookId, borrower.trim(), w);
		setBorrower("");
		// pick next available book if any
		const next = books.find((b) => !b.loan && b.id !== bookId);
		setBookId(next ? next.id : "");
		setWeeks(1);
	};

	return (
		<div className='loan-manager'>
			<button onClick={onBack} className='back-button'>
				← Back to Catalog
			</button>

			<h2>Loan Management</h2>

			{availableBooks.length > 0 ? (
				<form
					onSubmit={handleSubmit}
					className='loan-form'
				>
					<div className='form-row'>
						<label>Borrower</label>
						<input
							value={borrower}
							onChange={(e) =>
								setBorrower(
									e.target
										.value
								)
							}
							placeholder="Borrower's name"
							required
						/>
					</div>

					<div className='form-row'>
						<label>Book</label>
						<select
							value={bookId}
							onChange={(e) =>
								setBookId(
									e.target
										.value
								)
							}
							required
						>
							<option value=''>
								-- Select a book
								--
							</option>
							{availableBooks.map(
								(b) => (
									<option
										key={
											b.id
										}
										value={
											b.id
										}
									>
										{
											b.title
										}
									</option>
								)
							)}
						</select>
					</div>

					<div className='form-row'>
						<label>Period (weeks)</label>
						<input
							type='number'
							min={1}
							max={4}
							value={weeks}
							onChange={(e) =>
								setWeeks(
									e.target
										.value
								)
							}
							required
						/>
					</div>

					<div className='form-row'>
						<button type='submit'>
							Create Loan
						</button>
					</div>
				</form>
			) : (
				<p>All books are currently on loan.</p>
			)}

			<section className='loaned-list'>
				<h3>Loaned Books</h3>
				{loanedBooks.length > 0 ? (
					<ul>
						{loanedBooks.map((b) => {
							const due = new Date(
								b.loan.dueDate
							);
							return (
								<li
									key={
										b.id
									}
									className='loan-item'
								>
									<div>
										<span className='loan-label'>
											Borrower:{" "}
										</span>
										<strong>
											{
												b
													.loan
													.borrower
											}
										</strong>
									</div>
									<div>
										<span className='loan-label'>
											Book
											Title:{" "}
										</span>
										{
											b.title
										}
									</div>
									<div>
										<span className='loan-label'>
											Due
											Date:{" "}
										</span>
										{due.toLocaleDateString()}
									</div>
								</li>
							);
						})}
					</ul>
				) : (
					<p>No active loans.</p>
				)}
			</section>
		</div>
	);
}
