import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import { getUniversityByIdAPI } from '../services/allAPI'


function UniversityView() {

    const { id } = useParams()

    const navigate = useNavigate()

    const [university, setUniversity] = useState({})
    const [loading, setLoading] = useState(true)

    const getUniversity = async () => {
        try {
            const result = await getUniversityByIdAPI(id)
            setUniversity(result.data)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getUniversity()
    }, [id])

    return (
        <>
            <Container className="my-5">

                {loading ?
                    <div className="text-center">
                        <Spinner animation="border" />
                    </div>
                    :
                    <Row className="align-items-center">

                        <Col md={6}>
                            <img
                                src={university.image}
                                alt={university.name}
                                className="img-fluid rounded shadow"
                            />
                        </Col>

                        <Col md={6}>

                            <h2 className="fw-bold text-primary mt-3">
                                {university.name}
                            </h2>

                            <p className="text-secondary">
                                {university.description}
                            </p>

                            <hr />

                            <h5>University Information</h5>

                            <p>
                                <strong>Country:</strong> {university.country}
                            </p>

                            <p>
                                <strong>Location:</strong> {university.location}
                            </p>

                            <p>
                                <strong>Ranking:</strong> #{university.ranking}
                            </p>

                            <p>
                                <strong>Tuition Fee:</strong> {university.tuitionFee}
                            </p>

                            <div className="d-flex gap-3 mt-4">

                                <Button variant="primary" onClick={() => navigate(`/application/${id}`)}>
                                    Apply Now
                                </Button>

                                
                            </div>

                        </Col>

                    </Row>
                }

            </Container>
        </>
    )
}

export default UniversityView
