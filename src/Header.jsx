import './Header.css';

function Header({ header, onSearch }) {
  return (
    <div>
      <div className="header">
        <h1 className="head">{header}</h1>
        <input
          type="text"
          placeholder="Search staff..."
          onChange={(e) => onSearch(e.target.value)}
          className="search"
        />
      </div>

      <div className="pos">
        <h2 className="head">{header}</h2>
        <input
          type="text"
          placeholder="Search staff..."
          onChange={(e) => onSearch(e.target.value)}
          className="pos"
        />
      </div>
    </div>
  );
}

export default Header;