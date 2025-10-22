import Navigationbar from "../components/Navbar";
import Footer from "../components/Footer";

const AddRecipe = () => (
  <>
    <Navigationbar />
    <form className="add-recipe-form">
      <h2>Please, fill in this form</h2>
      <label for="name"> Name: </label>
      <input type="text" id="name"></input>
      <label for="age">Age</label>
      <input type="number"></input>
    </form>
    <Footer />
  </>
);
export default AddRecipe;
