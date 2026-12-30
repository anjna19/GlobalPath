
import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getAllCountriesAPI } from '../services/allAPI'

function Countries() {

    const [countries, setCountries] = useState([])
    const [loading, setLoading] = useState(true)

    const getCountries = async () => {
        try {
            const result = await getAllCountriesAPI()
            setCountries(result.data)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCountries()
    }, [])

    return (
        <Container className="my-5">

            <div className="text-center mb-5">
                <h2 className="fw-bold text-primary">
                    Explore Study Destinations
                </h2>
                <p className="text-secondary">
                    Choose your dream country and start your study abroad journey.
                </p>
            </div>

            {loading ?
                <div className="text-center">
                    <Spinner animation="border" variant="primary" />
                </div>
                :
                countries.length === 0 ?
                    <h5 className="text-center text-muted">
                        No countries available
                    </h5>
                    :
                    <Row>
                        {countries.map((country) => (

                            <Col md={4} lg={3} className="mb-4" key={country.id}>

                                <Card className="h-100 shadow-sm border-0">

                                    <Card.Img
                                        variant="top"
                                        src={country.image}
                                        style={{
                                            height: '200px',
                                            objectFit: 'cover'
                                        }}
                                    />

                                    <Card.Body className="d-flex flex-column">

                                        <Card.Title className="fw-bold">
                                            {country.name}
                                        </Card.Title>

                                        <Card.Text className="text-secondary">
                                            {country.description}
                                        </Card.Text>

                                        <Button
                                            as={Link}
                                            to="/universities"
                                            variant="primary"
                                            className="mt-auto"
                                        >
                                            Explore Universities
                                        </Button>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}
                    </Row>
            }

        </Container>
    )
}

export default Countries
