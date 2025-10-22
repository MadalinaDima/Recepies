import { Container } from "react-bootstrap";
import { Nav } from "react-bootstrap";
import { Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

function Navigationbar() {
  return (
    <>
      <Navbar className="bg-light-green " data-bs-theme="light">
        <Container className="navigation-container d-flex flex-wrap">
          <Nav.Link as={Link} to="/" className=" deliciously">
            Deliciously
          </Nav.Link>
          <Nav className=" navigation-container me-auto column-gap-4">
            <Nav.Link as={Link} to="/recipes">
              Recipes
            </Nav.Link>
            <Nav.Link as={Link} to="/contact">
              Contact
            </Nav.Link>
            <Nav.Link as={Link} to="/addrecipe">
              Add your own recipe
            </Nav.Link>
          </Nav>
        </Container>
        <div className="login-btn">
          <Nav.Link as={Link} to="/login">
            Login
          </Nav.Link>
        </div>
      </Navbar>
    </>
  );
}

export default Navigationbar;
