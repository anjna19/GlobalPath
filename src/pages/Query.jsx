
import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap'
import { addQueryAPI } from '../services/allAPI'

function Query() {

    const [query, setQuery] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await addQueryAPI(query)

            alert('Your query has been submitted successfully!')

            setQuery({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            })
        }
        catch (error) {
            console.log(error)
            alert('Something went wrong. Please try again.')
        }
    }

    return (
        <Container className="my-5">

            <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">
                    Have Any Questions?
                </h2>
                <p className="text-secondary">
                    Send us your enquiry. Our team will help you with your study abroad journey.
                </p>
            </div>

            <Row className="justify-content-center">
                <Col md={8} lg={7}>

                    <Card className="p-4 shadow border-0">

                        <Form onSubmit={handleSubmit}>

                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your name"
                                    value={query.name}
                                    onChange={(e) => setQuery({...query, name:e.target.value})}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                    value={query.email}
                                    onChange={(e) => setQuery({...query, email:e.target.value})}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    value={query.phone}
                                    onChange={(e) => setQuery({...query, phone:e.target.value})}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Subject</Form.Label>
                                <Form.Select
                                    value={query.subject}
                                    onChange={(e) => setQuery({...query, subject:e.target.value})}
                                    required
                                >
                                    <option value="">Select your query</option>
                                    <option value="University Admission">University Admission</option>
                                    <option value="Courses">Courses</option>
                                    <option value="Scholarships">Scholarships</option>
                                    <option value="Visa Assistance">Visa Assistance</option>
                                    <option value="Other">Other</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label>Your Message</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={4}
                                    placeholder="Write your query here..."
                                    value={query.message}
                                    onChange={(e) => setQuery({...query, message:e.target.value})}
                                    required
                                />
                            </Form.Group>

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-100"
                            >
                                Submit Enquiry
                            </Button>

                        </Form>

                    </Card>

                </Col>
            </Row>

        </Container>
    )
}

export default Query
