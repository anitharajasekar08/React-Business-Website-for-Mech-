import React, { useState } from 'react';
import './Contactpage.css';
import { Container, Row, Col, Form } from 'react-bootstrap';

export default function Formsection() {

  const [login, setLogin] = useState({
    uname: "",
    uemail: "",
    uphone: "",
    umsg: ""
  });

  const [err, setErr] = useState("");

  const userHandle = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
    setErr("");
  };

  const Handleclick = (e) => {
    e.preventDefault();

    if (!login.uname || !login.uemail || !login.uphone || !login.umsg) {
      setErr("Please enter all required fields");
      return;
    }

    console.log(login);
    alert("Data submitted successfully");

    setLogin({
      uname: "",
      uemail: "",
      uphone: "",
      umsg: ""
    });
  };

  return (
    <div className='form-container'>
      <Container>
        <form onSubmit={Handleclick}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Control
                  type="text"
                  name="uname"
                  value={login.uname}
                  onChange={userHandle}
                  placeholder="Your Name*"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  type="email"
                  name="uemail"
                  value={login.uemail}
                  onChange={userHandle}
                  placeholder="Your Email*"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  type="tel"
                  name="uphone"
                  value={login.uphone}
                  onChange={userHandle}
                  placeholder="Your Phone*"
                />
              </Form.Group>

              <p className='para'>We will contact you within one business day.</p>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="umsg"
                  value={login.umsg}
                  onChange={userHandle}
                  placeholder="Message*"
                />
              </Form.Group>

              {err && <p className="text-danger">{err}</p>}

              <div className='formbtn'>
                <button type="submit">Send Message</button>
              </div>
            </Col>
          </Row>
        </form>
      </Container>
    </div>
  );
}
