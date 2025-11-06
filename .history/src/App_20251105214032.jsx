import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import Book from "./components/Book";
import LoanManager from "./components/LoanManager";
import BookDetails from "./components/BookDetails";
import "./App.css";

export default function App() {
    const [books, setBooks] = useState(() => {
        const saved = localStorage.getItem("books");
        return saved ? JSON.parse(saved) : [];
    });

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
    const [filterType, setFilterType] = useState("all");
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [showLoans, setShowLoans] = useState(false);
    const [viewingBookId, setViewingBookId] = useState(null);

    useEffect(() => {
        localStorage.setItem(
            "books",
            JSON.stringify(books.map(({ selected, ...b }) => b))
        );
    }, [books]);

    const handleSelectBook = (id) =>
        setBooks((prev) =>
            prev.map((b) =>
                b.id === id
                    ? { ...b, selected: !b.selected }
                    : { ...b, selected: false }
            )
        );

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
        const selectedBook = books.find((b) => b.selected);
        if (!selectedBook) {
            alert("Please select a book to edit.");
            return;
        }
        
        if (selectedBook.loan) {
            alert("Cannot edit a book that is currently on loan.");
            return;
        }

        setFormData({ ...selectedBook });
        setIsDialogOpen(true);
    };

    const handleDeleteBook = () => {
        const selectedBook = books.find((b) => b.selected);
        if (!selectedBook) {
            alert("Please select a book to delete.");
            return;
        }

        if (selectedBook.loan) {
            alert("Cannot delete a book that is currently on loan.");
            return;
        }

        setBooks((prev) =>
            prev.filter((b) => b.id !== selectedBook.id)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.author) {
            alert("Please enter at least a title and author.");
            return;
        }

        if (formData.id) {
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
                                  // --- FIX FOR PLACEHOLDER ---
                                  "https://placehold.co/150x200?text=Book",
                          }
                        : b
                )
            );
        } else {
            const newBook = {
                ...formData,
                id: nanoid(),
                selected: false,
                image:
                    formData.link ||
                    // --- FIX FOR PLACEHOLDER ---
                    "https://placehold.co/150x200?text=Book",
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

    const handleLoanBook = (bookId, borrower, weeks) => {
        const now = new Date();
        const due = new Date(now);
        due.setDate(due.getDate() + weeks * 7);
        setBooks((prev) =>
            prev.map((b) =>
                b.id === bookId
                    ? {
                          ...b,
                          loan: {
                              borrower,
                              dueDate: due.toISOString(),
                              weeks,
                              borrowedAt: now.toISOString(),
                          },
                      }
                    : b
            )
        );
    };

    const handleReturnLoan = (bookId) =>
        setBooks((prev) =>
            prev.map((b) =>
                b.id === bookId ? { ...b, loan: undefined } : b
            )
        );

    const handleCloseDialog = () => setIsDialogOpen(false);

    const filteredBooks = books.filter((b) => {
        if (!filter) return true;
        if (filterType === "publisher")
            return b.publisher
                ?.toLowerCase()
                .includes(filter.toLowerCase());
        if (filterType === "language")
            return b.language
                ?.toLowerCase()
                .includes(filter.toLowerCase());
        return (
            b.publisher
                ?.toLowerCase()
                .includes(filter.toLowerCase()) ||
            b.language?.toLowerCase().includes(filter.toLowerCase())
        );
    });

    const bookToView = viewingBookId
        ? books.find((b) => b.id === viewingBookId)
        : null;

    const selectedBook = books.find((b) => b.selected);

    return (
        <div className='app'>
            <header className='app-header'>
                <h1>📚 Rosie’s Book Catalog</h1>
            </header>

            <main className='content'>
                {showLoans ? (
                    <LoanManager
                        books={books}
                        onLoan={handleLoanBook}
                        onReturn={handleReturnLoan}
                        onBack={() => setShowLoans(false)}
                    />
                ) : bookToView ? (
                    <BookDetails 
                        book={bookToView} 
                        onClose={() => setViewingBookId(null)} 
                    />
                ) : (
                    <>
                        <div className='left-column'>
                            <button
                                className='manage-loans-button'
                                onClick={() =>
                                    setShowLoans(
                                        true
                                    )
                                }
                            >
                                Manage Loans
                            </button>

                            <div className='filter-box'>
                                <select
                                    value={
                                        filterType
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setFilterType(
                                            e
                                                .target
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
                                    value={
                                        filter
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setFilter(
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                />
                            </div>

                            <button
                                className='add-button'
                                onClick={
                                    handleAddClick
                                }
                            >
                                + Add
                            </button>

                            <div className='action-buttons'>
                                <button
                                    className='edit-button'
                                    onClick={
                                        handleEditBook
                                    }
                                    disabled={!selectedBook || !!selectedBook.loan}
                                >
                                    Edit
                                </button>
                                <button
                                    className='delete-button'
                                    onClick={
                                        handleDeleteBook
                                    }
                                    disabled={!selectedBook || !!selectedBook.loan}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>

                        <div className='books-grid'>
                            {filteredBooks.length >
                            0 ? (
                                filteredBooks.map(
                                    (
                                        book
                                    ) => (
                                        <Book
                                            key={
                                                book.id
                                            }
                                            {...book}
                                            selected={
                                                !!book.selected
                                            }
                                            onSelect={
                                                handleSelectBook
                                            }
                                            onViewDetails={() => setViewingBookId(book.id)}
                                        />
                                    )
                                )
                            ) : (
                                <p>
                                    No books
                                    found.
                                </p>
                            )}
                        </div>

                        {isDialogOpen && (
                            <dialog
                                id='book-dialog'
                                open
                            >
                                <h2>
                                    {formData.id
                                        ? "Edit Book"
                                        : "Add New Book"}
                                </h2>
                                <form
                                    onSubmit={
                                        handleSubmit
                                    }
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
                                    ].map(
                                        (
                                            field
                                        ) => (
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
                                                    // THE STRAY TEXT "ANASl" WAS HERE. IT IS NOW REMOVED.
                                                />
                                            </div>
                                        )
                                    )}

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
                    </>
                )}
            </main>

            <footer className='app-footer'>
                <p>© Rosie Lee, 2025</p>
            </footer>
        </div>
    );
}