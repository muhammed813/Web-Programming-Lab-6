function FilterForm({ filterText, onFilterChange }) {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
      <label htmlFor="title-filter" style={{ marginRight: "8px" }}>
        Filter by title:
      </label>
      <input
        id="title-filter"
        type="text"
        placeholder="Search post title..."
        value={filterText}
        onChange={(e) => onFilterChange(e.target.value)}
      />
    </form>
  );
}

export default FilterForm;