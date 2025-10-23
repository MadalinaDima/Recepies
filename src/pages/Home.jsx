import Navigationbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navigationbar />
      <section className="home-section">
        <div className="main-page">
          <h2 className="discover">Welcome to Deliciously</h2>
          <img
            className="pasta-img"
            alt="lunch"
            src="https://png.pngtree.com/png-vector/20250321/ourmid/pngtree-delicious-fast-food-chicken-tenders-art-illustration-png-image_15833244.png"
          />
          <br />

          <h3>Find the inspiration you need...</h3>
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
