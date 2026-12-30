
import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap'
import { useParams, useNavigate } from 'react-router-dom'
import { getUniversityByIdAPI, addApplicationAPI } from '../services/allAPI'

function Application() {

    const { id } = useParams()
    const navigate = useNavigate()

    const [university, setUniversity] = useState({})

    const [application, setApplication] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        universityId: id
    })

    const getUniversity = async () => {
        try {
            const result = await getUniversityByIdAPI(id)
            setUniversity(result.data)
        }
        catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getUniversity()
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await addApplicationAPI({
                ...application,
                university: university.name,
                country: university.country,
                status: 'Pending'
            })

            alert('Application submitted successfully!')
            navigate('/')

        }
        catch (error) {
            console.log(error)
            alert('Something went wrong!')
        }
    }

    return (
        <Container className="my-5">
            <h2 className="text-center fw-bold mb-2">University Application</h2>
            <p className="text-center text-secondary mb-4">
                Fill in your details to apply.
            </p>

            <Row className="justify-content-center">
                <Col md={7}>
                    <Card className="p-4 shadow border-0">

                        <h5 className="text-primary mb-3">
                            {university.name}
                        </h5>

                        <Form onSubmit={handleSubmit}>

                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your name"
                                    value={application.name}
                                    onChange={(e) => setApplication({
                                        ...application,
                                        name: e.target.value
                                    })}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                    value={application.email}
                                    onChange={(e) => setApplication({
                                        ...application,
                                        email: e.target.value
                                    })}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    value={application.phone}
                                    onChange={(e) => setApplication({
                                        ...application,
                                        phone: e.target.value
                                    })}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label>Interested Course</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter course name"
                                    value={application.course}
                                    onChange={(e) => setApplication({
                                        ...application,
                                        course: e.target.value
                                    })}
                                    required
                                />
                            </Form.Group>

                            <Button type="submit" variant="primary" className="w-100">
                                Submit Application
                            </Button>

                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default Application
