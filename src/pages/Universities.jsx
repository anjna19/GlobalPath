
import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Form, Spinner } from 'react-bootstrap'
import { getAllUniversitiesAPI } from '../services/allAPI'
import { Link, useLocation } from 'react-router-dom'

function Universities() {

    const [universities, setUniversities] = useState([])
    const [searchKey, setSearchKey] = useState('')
    const [country, setCountry] = useState('All')
    const [loading, setLoading] = useState(true)

    const location = useLocation()
    const searchParams = new URLSearchParams(location.search)

    const searchText = searchParams.get('search') || ''
    const countryText = searchParams.get('country') || 'All'

    const getUniversities = async () => {
        try {
            const result = await getAllUniversitiesAPI()
            setUniversities(result.data)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getUniversities()
    }, [])

    // Update search and country from URL
    useEffect(() => {
        setSearchKey(searchText)
        setCountry(countryText)
    }, [searchText, countryText])

    // Search and Filter
    const filteredUniversities = universities.filter((item) =>
        (
            item.name.toLowerCase().includes(searchKey.toLowerCase()) ||
            item.country.toLowerCase().includes(searchKey.toLowerCase())
        ) &&
        (
            country === 'All' || item.country === country
        )
    )

    return (
        <>
            <Container className="my-5">

                <div className="text-center mb-4">
                    <h2 className="fw-bold">Explore Universities</h2>
                    <p className="text-secondary">
                        Discover the best universities around the world.
                    </p>
                </div>

                {/* Search and Filter */}

                <Row className="mb-4">

                    <Col md={8}>
                        <Form.Control
                            type="text"
                            placeholder="Search university or country..."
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

                {/* University Cards */}

                {loading ?
                    <div className="text-center">
                        <Spinner animation="border" />
                    </div>
                    :
                    <Row>

                        {filteredUniversities.length > 0 ?

                            filteredUniversities.map((item) => (

                                <Col md={6} lg={3} className="mb-4" key={item.id}>

                                    <Card className="h-100 shadow-sm">

                                        <Card.Img
                                            variant="top"
                                            src={item.image}
                                            height="180"
                                            style={{ objectFit: 'cover' }}
                                        />

                                        <Card.Body className="d-flex flex-column">

                                            <Card.Title>
                                                {item.name}
                                            </Card.Title>

                                            <Card.Text>
                                                <strong>Country:</strong> {item.country}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Location:</strong> {item.location}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Ranking:</strong> #{item.ranking}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Tuition Fee:</strong> {item.tuitionFee}
                                            </Card.Text>

                                            <Button
                                                as={Link}
                                                to={`/university/${item.id}`}
                                                variant="primary"
                                                className="w-100 mt-auto"
                                            >
                                                View Details
                                            </Button>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            ))

                            :

                            <Col>
                                <h5 className="text-center text-secondary">
                                    No Universities Found!
                                </h5>
                            </Col>

                        }

                    </Row>
                }

            </Container>
        </>
    )
}

export default Universities
