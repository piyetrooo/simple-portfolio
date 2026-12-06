import ivos from '../assets/ivos.jpg'
import badminton from '../assets/badminton.png'
import killerpietro from '../assets/killerpietro.jpg'
import z from '../assets/z.png'
function Hobbies() {
  return (
    <>
    <section id="hobbies">
      <h2>Hobbies</h2>

      <div class="hobby-grid">
        
        <div class="hobby">
          <a href="https://www.leagueoflegends.com/en-us/" target="_blank" rel="noopener noreferrer" class="hobby-link">
          <h3>Gaming</h3>
          <img class="photo2" src={z} alt=""/>
        </a>
          <p><i>I played League of legends a lot of times. Aside from this game, i also played tekken7, ros, farlight, etc.</i></p>
        </div>
        <div class="hobby">
          <a href="https://open.spotify.com/playlist/64MQVm5HloJDszC4oIP2mD" target="_blank" rel="noopener noreferrer" class="hobby-link">
          <h3>Music</h3>
            <img class="photo2" src={ivos} alt="music photo"/>
        </a>
          <p><i>I love listening to different genres of music. I love how it can make me feel different emotions.</i></p>
        </div>
        <div class="hobby">
          <a href="https://bwfbadminton.com/" target="_blank" rel="noopener noreferrer" class="hobby-link">
          <h3>Sports</h3>
          <img class ="photo2" src={badminton} alt="sports photo"/>
          </a>
          <p><i>I love playing badminton and other sports. It helps me stay fit and relieve stress.</i></p>
        </div>
        <div class="hobby">
          <a href="https://asurascans.com/comics" target="_blank" rel="noopener noreferrer" class="hobby-link">
          <h3>Reading</h3>
          <img class="photo2" src={killerpietro} alt="reading photo"/>
          </a>
          <p><i>I love reading manhwa/manhua/manga. It fulfills me the dre.</i></p>
        </div>
      </div>
    </section>
    </>
  );
}
export default Hobbies
