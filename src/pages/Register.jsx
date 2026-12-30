
import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import { registerAPI } from '../services/allAPI'
import { Link, useNavigate } from 'react-router-dom'

function Register() {

    const navigate = useNavigate()

    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
        role: 'user'
    })

    const handleRegister = async (e) => {
        e.preventDefault()

        if (!user.name || !user.email || !user.password) {
            alert('Please fill all fields')
        }
        else {
            try {
                await registerAPI(user)

                alert('Registration Successful')

                navigate('/login')
            }
            catch (error) {
                console.log(error)
            }
        }
    }

    return (
        <Container className="my-5 d-flex justify-content-center">

            <Card className="p-4 shadow" style={{ width: '450px' }}>

                <h3 className="text-center text-primary fw-bold">
                     Registration
                </h3>

                <Form onSubmit={handleRegister}>

                    <Form.Group className="mb-3">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter your name"
                            value={user.name}
                            onChange={(e) => setUser({...user, name:e.target.value})}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter your email"
                            value={user.email}
                            onChange={(e) => setUser({...user, email:e.target.value})}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Enter password"
                            value={user.password}
                            onChange={(e) => setUser({...user, password:e.target.value})}
                        />
                    </Form.Group>

                    <Button type="submit" className="w-100">
                        Register
                    </Button>

                </Form>

                <p className="text-center mt-3">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </Card>

        </Container>
    )
}

export default Register
