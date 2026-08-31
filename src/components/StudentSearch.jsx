function StudentSearch({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search students..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default StudentSearch;
