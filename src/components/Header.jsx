function Header({ fullName }) {
  return (
    <header className="bio-header">
      <h2 className="bio-name">{fullName}</h2>
    </header>
  );
}

export default Header;