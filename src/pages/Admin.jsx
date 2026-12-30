
import React, { useEffect, useState } from 'react'
import { Container, Table, Button } from 'react-bootstrap'
import { deleteQueryAPI, getAllQueriesAPI, getApplicationsAPI } from '../services/allAPI'


function Admin() {

    const [queries, setQueries] = useState([])
    const [applications, setApplications] = useState([])

    const getQueries = async () => {
        try {
            const result = await getAllQueriesAPI()
            setQueries(result.data)
        }
        catch (error) {
            console.log(error)
        }
    }

    const getApplications = async () => {
        try {
            const result = await getApplicationsAPI()
            setApplications(result.data)
        }
        catch (error) {
            console.log(error)
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteQueryAPI(id)
            alert('Enquiry deleted successfully')
            getQueries()
        }
        catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getQueries()
        getApplications()
    }, [])

    return (
        <Container className="my-5">
            <h2 className="text-center fw-bold mb-4">Admin Dashboard</h2>

            <h4 className="mb-3">Submitted Enquiries</h4>

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Subject</th>
                        <th>Message</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {queries.length > 0 ?
                        queries.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.phone}</td>
                                <td>{item.subject}</td>
                                <td>{item.message}</td>
                                <td>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                        :
                        <tr>
                            <td colSpan="7" className="text-center">
                                No enquiries found
                            </td>
                        </tr>
                    }
                </tbody>
            </Table>

            <h4 className="mb-3 mt-5">Student Applications</h4>

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>University</th>
                        <th>Country</th>
                        <th>Course</th>
                        
                    </tr>
                </thead>

                <tbody>
                    {applications.length > 0 ?
                        applications.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.phone}</td>
                                <td>{item.university}</td>
                                <td>{item.country}</td>
                                <td>{item.course}</td>
                                
                            </tr>
                        ))
                        :
                        <tr>
                            <td colSpan="8" className="text-center">
                                No applications found
                            </td>
                        </tr>
                    }
                </tbody>
            </Table>
        </Container>
    )
}

export default Admin
