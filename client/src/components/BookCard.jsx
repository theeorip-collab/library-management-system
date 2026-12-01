
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function BookCard({ book }) {
  const { addBook, removeBook, readingList } = useReadingList()

  const isInReadingList = readingList.some(
    (item) => item.id === book.id,
  )

  return (
    <article className="book-card">
      <h3>
        <Link to={`/books/${book.id}`}>
          {book.title}
        </Link>
      </h3>

      <p>Author: {book.author}</p>
      <p>Genre: {book.genre?.name || 'Uncategorized'}</p>

      {isInReadingList ? (
        <button
          type="button"
          onClick={() => removeBook(book.id)}
        >
          Remove from Reading List
        </button>
      ) : (
        <button
          type="button"
          onClick={() => addBook(book)}
        >
          Add to Reading List
        </button>
      )}
    </article>
  )
}

export default BookCard