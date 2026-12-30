
import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import { getAllUsersAPI } from '../services/allAPI'
import { Link, useNavigate } from 'react-router-dom'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()

        if (!email || !password) {
            alert('Please enter email and password')
            return
        }

        try {
            const result = await getAllUsersAPI()

            const user = result.data.find((item) =>
                item.email === email && item.password === password
            )

            if (user) {

                localStorage.setItem('loggedUser', JSON.stringify(user))

                alert('Login Successful')

                navigate('/')
            }
            else {
                alert('Invalid Email or Password')
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    return (
        <Container className="my-5 d-flex justify-content-center">

            <Card className="p-4 shadow" style={{ width: '450px' }}>

                <h3 className="text-center text-primary fw-bold">
                     Login
                </h3>

                <Form onSubmit={handleLogin}>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </Form.Group>

                    <Button type="submit" className="w-100">
                        Login
                    </Button>

                </Form>

                <p className="text-center mt-3">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </Card>

        </Container>
    )
}

export default Login
