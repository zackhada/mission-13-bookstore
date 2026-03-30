import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookList from './components/BookList';
import AdminBooks from './components/AdminBooks';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand navbar-dark bg-dark mb-0">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Bookstore
          </Link>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Books
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/adminbooks">
                Admin
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/adminbooks" element={<AdminBooks />} />
      </Routes>
    </Router>
  );
}

export default App;
