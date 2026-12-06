function Navbar() {
  // When "Light" is clicked, remove the "dark" class from the body
  function lightMode() {
    document.body.classList.remove("dark");
  }

  // When "Dark" is clicked, add the "dark" class to the body
  function darkMode() {
    document.body.classList.add("dark");
  }

  return (
    
   

    <nav>

      <a className="logo" href="#top">Leandjay</a>

      <ul className="links">
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#hobbies">Hobbies</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="theme-buttons">
        <button onClick={lightMode}>Light</button>
        <button onClick={darkMode}>Dark</button>
      </div>
    </nav>
  );
}

export default Navbar