import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";

function Loginform() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const vaildinput = (ev) => {
    if (ev.target.name === "email") {
      setUser({ ...user, email: ev.target.value });
      setError({
        ...error,
        emailerror:
          ev.target.value.length === 0
            ? "email is required"
            : ev.target.value.includes("@")
            ? ""
            : "email is invalid",
      });
    } else if (ev.target.name === "password") {
      setUser({ ...user, password: ev.target.value });
      setError({
        ...error,
        passworderror:
          ev.target.value.length === 0
            ? "password is required"
            : ev.target.value.length < 8
            ? "password is too short"
            : "",
      });
    }
  };

  const [error, setError] = useState({ emailerror: "", passworderror: "" });

  const vaildform = (ev) => {
    ev.preventDefault();
    if (error.emailerror === "" && error.passworderror === "") {
      alert("Login successful");
    }

  }

    

  return (
    <>
      <h1 className="text-center text-primary">Login</h1>
      <div className="container">
        <Form
          className="w-50 mx-auto my-5 bg"
          onSubmit={(ev) => {
            vaildform(ev);
            console.log(user);
            
          }}
        >
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <MdEmail />
            <Form.Label>Email address</Form.Label>
            <Form.Control
              value={user.email}
              name="email"
              onChange={(ev) => vaildinput(ev)}
              type="email"
              placeholder="Enter email"
            />
          </Form.Group>
          <p className="text-danger">{error.emailerror}</p>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <RiLockPasswordFill />
            <Form.Label>Password</Form.Label>

            <Form.Control
              value={user.password}
              name="password"
              onChange={(ev) => vaildinput(ev)}
              type="password"
              placeholder="Password"
            />
            <p className="text-danger">{error.passworderror}</p>
          </Form.Group>

          <Button variant="primary" className="w-100" type="submit">
            Submit
          </Button>
        </Form>
      </div>
    </>
  );
}

export default Loginform;
