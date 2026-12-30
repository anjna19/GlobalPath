import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Form, Spinner, Button } from 'react-bootstrap'
import { getAllScholarshipsAPI } from '../services/allAPI'


function Scholarships() {

    const [scholarships, setScholarships] = useState([])
    const [searchKey, setSearchKey] = useState('')
    const [country, setCountry] = useState('All')
    const [loading, setLoading] = useState(true)

    const getScholarships = async () => {
        try {
            const result = await getAllScholarshipsAPI()
            setScholarships(result.data)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getScholarships()
    }, [])

    // Search and Filter

    const filteredScholarships = scholarships.filter((item) => {

        return (
            item.name.toLowerCase().includes(searchKey.toLowerCase()) &&
            (country === 'All' || item.country === country)
        )

    })

    return (
        <>
            <Container className="my-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold">Explore Scholarships</h2>

                    <p className="text-secondary">
                        Discover scholarships and make your study abroad dream affordable.
                    </p>
                </div>

                {/* Search and Filter */}

                <Row className="mb-4">

                    <Col md={8}>
                        <Form.Control
                            type="text"
                            placeholder="Search scholarships..."
                            value={searchKey}
                            onChange={(e) => setSearchKey(e.target.value)}
                        />
                    </Col>

                    <Col md={4}>
                        <Form.Select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                        >
                            <option value="All">All Countries</option>
                            <option value="Canada">Canada</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="Australia">Australia</option>
                            <option value="Germany">Germany</option>
                        </Form.Select>
                    </Col>

                </Row>

                {/* Scholarship Cards */}

                {loading ?

                    <div className="text-center">
                        <Spinner animation="border" />
                    </div>

                    :

                    <Row>

                        {filteredScholarships.length > 0 ?

                            filteredScholarships.map((item) => (

                                <Col md={6} lg={4} className="mb-4" key={item.id}>

                                    <Card className="h-100 shadow-sm border-0">

                                        <Card.Body>

                                            <Card.Title className="text-primary fw-bold">
                                                {item.name}
                                            </Card.Title>

                                            <Card.Text>
                                                <strong>Country:</strong> {item.country}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>University:</strong> {item.university}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Scholarship Amount:</strong> {item.amount}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Eligibility:</strong> {item.eligibility}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Deadline:</strong> {item.deadline}
                                            </Card.Text>

                                            <Button variant="primary" className="w-100">
                                                View Scholarship
                                            </Button>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            ))

                            :

                            <h5 className="text-center text-secondary">
                                No Scholarships Found!
                            </h5>

                        }

                    </Row>

                }

            </Container>
        </>
    )
}

export default Scholarships
