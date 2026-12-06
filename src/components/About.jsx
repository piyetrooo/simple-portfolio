import akoto from '../assets/akoto.jpg'
function About  () {
    return (
<>
       
         <div className="hero">
      <img className="photo" src={akoto} alt="My photo" />

      <div className="hero-text">
        <h1>It's me, Leandjay!</h1>
        <p>A aspiring student whom dream was to be a developer some day.</p>
        <a className="button" href="https://github.com/piyetrooo" target="_blank">Get in touch</a>
      </div>
        </div>
        <section id="about">
        <h2>About</h2>
        <p><i>Im 21 Years Old, a BSIT-2D students tryna learn programming language that may be useful for me someday. May be timid sometimes but if something pique my interest, i'll explore it.</i></p>
        </section>


</>
    )
}

export default About