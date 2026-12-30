
import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <>
      <div className="bg-dark text-white py-5 mt-5">
        <Container>
          <Row>
            <Col md={4}>
              <h3 className="text-info fw-bold">GlobalPath</h3>
              <p>
                Explore global education opportunities and
                find the right university for your future.
              </p>
            </Col>

            <Col md={3}>
              <h5>Quick Links</h5>
              <p>Home</p>
              <p>Countries</p>
              <p>Universities</p>
              <p>Courses</p>
            </Col>

            <Col md={3}>
              <h5>Contact Us</h5>
              <p>Email: info@globalpath.com</p>
              <p>Phone: +91 9876543210</p>
              <p>Kerala, India</p>
            </Col>

            <Col md={2}>
              <h5>Follow Us</h5>
              <div className="d-flex gap-3 fs-4">
                <FaFacebook />
                <FaInstagram />
                <FaLinkedin />
              </div>
            </Col>
          </Row>

          <hr />

          <p className="text-center mb-0">
            © 2026 GlobalPath. All Rights Reserved.
          </p>
        </Container>
      </div>
    </>
  )
}

export default Footer
