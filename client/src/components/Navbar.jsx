
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function Navbar() {
  const { readingList, clearList } = useReadingList()

  return (
    <nav>
      <Link to="/">Home</Link>
      {' | '}
      <Link to="/">Browse Books</Link>
      {' | '}
      <Link to="/login">Login</Link>
      {' | '}
      <Link to="/register">Register</Link>
      {' | '}
      <Link to="/spaces/book">Book a Space</Link>
      {' | '}
      <Link to="/reading-list">
  Reading List ({readingList.length})
</Link>

      {readingList.length > 0 && (
        <button
          type="button"
          onClick={clearList}
        >
          Clear Reading List
        </button>
      )}
    </nav>
  )
}

export default Navbar
