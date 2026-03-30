import { useEffect, useState } from 'react';

interface Book {
  bookId: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
}

interface BooksResponse {
  books: Book[];
  totalCount: number;
  pageNum: number;
  pageSize: number;
  totalPages: number;
}

function BookList() {
  const [data, setData] = useState<BooksResponse | null>(null);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    fetch(
      `http://localhost:5000/api/books?pageNum=${pageNum}&pageSize=${pageSize}&sortBy=${sortBy}`
    )
      .then((res) => res.json())
      .then((d) => setData(d));
  }, [pageNum, pageSize, sortBy]);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setPageNum(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setPageNum(1);
  };

  if (!data) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Bookstore</h1>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex gap-3 align-items-center">
          <div>
            <label className="form-label mb-0 me-2">Sort by:</label>
            <select className="form-select form-select-sm d-inline-block w-auto" value={sortBy} onChange={handleSortChange}>
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="publisher">Publisher</option>
              <option value="price">Price</option>
            </select>
          </div>
          <div>
            <label className="form-label mb-0 me-2">Results per page:</label>
            <select className="form-select form-select-sm d-inline-block w-auto" value={pageSize} onChange={handlePageSizeChange}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
        <small className="text-muted">
          Showing {(pageNum - 1) * pageSize + 1}–{Math.min(pageNum * pageSize, data.totalCount)} of {data.totalCount} books
        </small>
      </div>

      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>ISBN</th>
            <th>Classification</th>
            <th>Category</th>
            <th>Pages</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {data.books.map((book) => (
            <tr key={book.bookId}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publisher}</td>
              <td>{book.isbn}</td>
              <td>{book.classification}</td>
              <td>{book.category}</td>
              <td>{book.pageCount}</td>
              <td>${book.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <nav>
        <ul className="pagination justify-content-center">
          <li className={`page-item ${pageNum === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPageNum(1)}>«</button>
          </li>
          <li className={`page-item ${pageNum === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPageNum((p) => p - 1)}>‹</button>
          </li>

          {Array.from({ length: data.totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === data.totalPages || Math.abs(p - pageNum) <= 2)
            .reduce<(number | string)[]>((acc, p, i, arr) => {
              if (i > 0 && (p as number) - (arr[i - 1] as number) > 1) acc.push('...');
              acc.push(p);
              return acc;
            }, [])
            .map((item, i) =>
              item === '...' ? (
                <li key={`ellipsis-${i}`} className="page-item disabled">
                  <span className="page-link">…</span>
                </li>
              ) : (
                <li key={item} className={`page-item ${item === pageNum ? 'active' : ''}`}>
                  <button className="page-link" onClick={() => setPageNum(item as number)}>
                    {item}
                  </button>
                </li>
              )
            )}

          <li className={`page-item ${pageNum === data.totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPageNum((p) => p + 1)}>›</button>
          </li>
          <li className={`page-item ${pageNum === data.totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPageNum(data.totalPages)}>»</button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default BookList;
