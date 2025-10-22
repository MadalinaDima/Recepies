import Navigationbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navigationbar />
      <section className="home-section">
        <div className="main-page">
          <h2 className="discover">Discover the special flavor ...</h2>
          <img
            className="pasta-img"
            alt="pasta"
            src="https://png.pngtree.com/png-vector/20240901/ourmid/pngtree-pasta-with-pesto-and-basil-png-image_13711930.png"
          />
          <br />

          <h3>Pasta al pesto</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            nihil magni corporis ad neque, saepe ex at praesentium nemo officiis
            impedit labore incidunt maiores, quisquam non. Sint at soluta, enim
            aliquid vel dolores distinctio! Quos ipsa animi natus debitis
            repellendus!
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
export default Home;
