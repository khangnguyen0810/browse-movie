const Search = ({ searchTerm, setSearchTerm }) => {
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            setSearchTerm(e.target.value);
        }
    };
    return (
        <div className="search">
            <img src="search.svg" alt="search" />
            <input
                type="text"
                placeholder="Tìm kiếm con cặc..."
                onKeyDown={ (e) => {handleKeyDown(e)} }
            />
        </div>
    );
};

export default Search