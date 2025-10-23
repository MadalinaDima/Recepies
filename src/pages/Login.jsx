import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { Button } from "react-bootstrap";

import "../styles/Login.css";

function LoginForm() {
  fetch("https://fakestoreapi.com/users")
    .then((response) => response.json())
    .then((data) => console.log(data));
  return (
    <>
      <section className="log-sign-section">
        <div className="log-sign-form">
          <div className="login-form">
            <h3>Login</h3>
            <FloatingLabel
              controlId="floatingInput"
              label="Username"
              className="mb-3"
            >
              <Form.Control type="email" placeholder="name@example.com" />
            </FloatingLabel>
            <FloatingLabel controlId="floatingPassword" label="Password">
              <Form.Control type="password" placeholder="Password" />
              <Button variant="light" className="button">
                Log in
              </Button>
            </FloatingLabel>
          </div>
          <div className="signIn-form">
            <h3>Sign up</h3>
            <FloatingLabel
              controlId="floatingInput"
              label="Username"
              className="mb-3"
            >
              <Form.Control type="email" placeholder="name@example.com" />
            </FloatingLabel>
            <FloatingLabel controlId="floatingPassword" label="Password">
              <Form.Control type="password" placeholder="Password" />
              <Button variant="light" className="button">
                Sign up
              </Button>
            </FloatingLabel>
          </div>
        </div>
      </section>
    </>
  );
}

export default LoginForm;
