
import { useState } from 'react'
import { useReadingList } from '../context/ReadingListContext'
import API_BASE_URL from '../api'

function ReadingListPage() {
  const { readingList, removeBook } = useReadingList()
  const [message, setMessage] = useState('')
  const [loadingBookId, setLoadingBookId] = useState(null)

  async function handleBorrowRequest(bookId) {
    const token = localStorage.getItem('token')

    if (!token) {
      setMessage('Please log in before requesting a book.')
      return
    }

    setMessage('')
    setLoadingBookId(bookId)

    try {
      const response = await fetch(`${API_BASE_URL}/borrow-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookId }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to submit borrowing request.',
        )
      }

      removeBook(bookId)
      setMessage('Borrowing request submitted successfully.')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoadingBookId(null)
    }
  }

  return (
    <main>
      <h1>My Reading List</h1>

      {readingList.length === 0 ? (
        <p>Your reading list is empty.</p>
      ) : (
        <ul>
          {readingList.map((book) => (
            <li key={book.id}>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>

              <button
                type="button"
                onClick={() => handleBorrowRequest(book.id)}
                disabled={loadingBookId !== null}
              >
                {loadingBookId === book.id
                  ? 'Submitting...'
                  : 'Request to Borrow'}
              </button>

              <button
                type="button"
                onClick={() => removeBook(book.id)}
                disabled={loadingBookId !== null}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {message && <p role="status">{message}</p>}
    </main>
  )
}

export default ReadingListPage