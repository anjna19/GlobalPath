import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Form, Spinner } from 'react-bootstrap'
import { getAllCoursesAPI } from '../services/allAPI'


function Courses() {

    const [courses, setCourses] = useState([])
    const [searchKey, setSearchKey] = useState('')
    const [country, setCountry] = useState('All')
    const [degree, setDegree] = useState('All')
    const [loading, setLoading] = useState(true)

    const getCourses = async () => {
        try {
            const result = await getAllCoursesAPI()
            setCourses(result.data)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCourses()
    }, [])

    // Search and Filter

    const filteredCourses = courses.filter((item) => {

        return (
            item.name.toLowerCase().includes(searchKey.toLowerCase()) &&
            (country === 'All' || item.country === country) &&
            (degree === 'All' || item.degree === degree)
        )

    })

    return (
        <>
            <Container className="my-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold">Explore Courses</h2>
                    <p className="text-secondary">
                        Find the right course for your future.
                    </p>
                </div>

                {/* Search and Filters */}

                <Row className="mb-4">

                    <Col md={4}>
                        <Form.Control
                            type="text"
                            placeholder="Search courses..."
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

                    <Col md={4}>
                        <Form.Select
                            value={degree}
                            onChange={(e) => setDegree(e.target.value)}
                        >
                            <option value="All">All Degrees</option>
                            <option value="Bachelor's">Bachelor's</option>
                            <option value="Master's">Master's</option>
                            <option value="PhD">PhD</option>
                        </Form.Select>
                    </Col>

                </Row>

                {/* Course Cards */}

                {loading ?

                    <div className="text-center">
                        <Spinner animation="border" />
                    </div>

                    :

                    <Row>

                        {filteredCourses.length > 0 ?

                            filteredCourses.map((item) => (

                                <Col md={4} className="mb-4" key={item.id}>

                                    <Card className="h-100 shadow-sm border-0">

                                        <Card.Body>

                                            <Card.Title className="text-primary">
                                                {item.name}
                                            </Card.Title>

                                            <Card.Text>
                                                <strong>University:</strong> {item.university}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Country:</strong> {item.country}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Degree:</strong> {item.degree}
                                            </Card.Text>

                                            <Card.Text>
                                                <strong>Duration:</strong> {item.duration}
                                            </Card.Text>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            ))

                            :

                            <h5 className="text-center text-secondary">
                                No Courses Found!
                            </h5>

                        }

                    </Row>

                }

            </Container>
        </>
    )
}

export default Courses
