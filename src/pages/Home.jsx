
import React from 'react'
import { useEffect, useState } from 'react'
import { Container, Row, Col, Button, Form, Card, Spinner } from 'react-bootstrap'
import { FaSearch, FaGraduationCap } from 'react-icons/fa'
import { getAllCountriesAPI, getAllCoursesAPI } from '../services/allAPI'
import { LuGraduationCap } from "react-icons/lu";
import { FaGlobe } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom'
import Query from './Query'


function Home() {

  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [courses, setCourses] = useState([])
  const navigate = useNavigate()
  const [search, setSearch] = useState('')


  const getCountries = async () => {
    try {
      const result = await getAllCountriesAPI()

      console.log(result.data)

      setCountries(result.data)
    }
    catch (error) {
      console.log(error)
    }
    finally {
      setLoading(false)
    }
  }

  const getCourses = async () => {
    try {
      const result = await getAllCoursesAPI()
      setCourses(result.data)
    }
    catch (error) {
      console.log(error)
    }
  }

  const handleSearch = () => {
    if (search.trim() === '') {
      alert('Please enter a country or university name')
    }
    else {
      navigate(`/universities?search=${search}`)
    }
  }

  useEffect(() => {
    getCourses()
    getCountries()
  }, [])

  return (
    <>
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <h1 className="display-4 fw-bold text-white">
                Your Global Education Journey Starts Here
              </h1>

              <p className="text-white fs-5 mt-3">
                Discover top universities, explore courses and
                achieve your dream of studying abroad.
              </p>

              <div className="bg-white p-3 rounded mt-4">
                <Form onSubmit={(e) => {
                  e.preventDefault()
                  handleSearch()
                }}>
                  <Row>
                    <Col md={9}>
                      <Form.Control
                        type="text"
                        placeholder="Search country or university..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </Col>

                    <Col md={3}>
                      <Button
                        type="submit"
                        variant="primary"
                        className="w-100 mt-2 mt-md-0"
                      >
                        <FaSearch /> Search
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </div>

              <Button as={Link} to="/universities" variant="light" className="mt-4 text-primary fw-bold">
                Explore Universities
              </Button>
            </Col>

            <Col md={5} className="text-center mt-4 mt-md-0">
              <FaGraduationCap className="text-white" size={180} />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Popular Destinations */}

      {/* Popular Destinations */}

      <Container className="my-5">

        <div className="text-center mb-4">
          <h2 className="fw-bold">Popular Study Destinations</h2>
          <p className="text-secondary">
            Explore the best countries for your higher education.
          </p>
        </div>

        {loading ?
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
          </div>
          :
          <Row>
            {countries.map((country) => (

              <Col md={3} className="mb-4" key={country.id}>

                <Card className="h-100 shadow-sm border-0">

                  <Card.Img
                    variant="top"
                    src={country.image}
                    height="200"
                    style={{ objectFit: 'cover' }}
                  />

                  <Card.Body>
                    <Card.Title>
                      {country.name}
                    </Card.Title>

                    <Card.Text>
                      {country.description}
                    </Card.Text>

                    <Button as={Link}
                      to={`/universities?country=${encodeURIComponent(country.name)}`} variant="primary">
                      Explore More
                    </Button>
                  </Card.Body>

                </Card>

              </Col>

            ))}
          </Row>
        }



      </Container>


      {/* Popular Courses */}

      <Container className="my-5">

        <div className="text-center mb-4">
          <h2 className="fw-bold">Popular Courses</h2>
          <p className="text-secondary">
            Explore courses and find the right program for your future.
          </p>
        </div>

        <Row>
          {courses.map((course) => (

            <Col md={4} className="mb-4" key={course.id}>

              <Card className="h-100 shadow-sm border-0">

                <Card.Body>

                  <Card.Title className="fw-bold text-primary">
                    {course.name}
                  </Card.Title>

                  <Card.Text>
                    <strong>University:</strong> {course.university}
                  </Card.Text>

                  <Card.Text>
                    <strong>Country:</strong> {course.country}
                  </Card.Text>

                  <Card.Text>
                    <strong>Degree:</strong> {course.degree}
                  </Card.Text>

                  <Card.Text>
                    <strong>Duration:</strong> {course.duration}
                  </Card.Text>

                  <Button
                    variant="primary"
                    className="w-100"
                    as={Link}
                    to="/courses"
                  >
                    Explore Courses
                  </Button>

                </Card.Body>

              </Card>

            </Col>

          ))}
        </Row>

      </Container>



      {/* Why Choose Us */}
      <div className="bg-light py-5">
        <Container className="text-center">
          <h2 className="fw-bold">Why Choose GlobalPath?</h2>

          <Row className="mt-4">
            <Col md={4}>
              <h4><LuGraduationCap /></h4>
              <h5>Top Universities</h5>
              <p>Explore reputed universities worldwide.</p>
            </Col>

            <Col md={4}>
              <h4><FaGlobe /></h4>
              <h5>Global Opportunities</h5>
              <p>Discover education opportunities across countries.</p>
            </Col>

            <Col md={4}>
              <h4><FaLightbulb /></h4>
              <h5>Expert Guidance</h5>
              <p>Find the right path for your future.</p>
            </Col>
          </Row>
        </Container>
      </div>

       <Query />
    </>
  )
}

export default Home
