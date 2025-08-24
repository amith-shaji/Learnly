import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { Button, Container, Form, Row, Col, Card, Alert, Accordion } from 'react-bootstrap';

function ObjectDetection() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [detectedObjects, setDetectedObjects] = useState([]);
    const [error, setError] = useState(null);
    const location = useLocation();
    const fileInputRef = useRef(null);

    useEffect(() => {
        setSelectedImage(null);
        setImagePreview(null);
        setDetectedObjects([]);
        setError(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }, [location]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
            setDetectedObjects([]);
            setError(null);
        } else {
            setImagePreview(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedImage) {
            setError('Please upload an image');
            return;
        }

        const formData = new FormData();
        formData.append('image', selectedImage);

        try {
            const response = await axios.post('http://localhost:5000/api/detect', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setError(null);
            setDetectedObjects(response.data.objects);
        } catch (error) {
            setError('Oops! Something went wrong. Try again!');
            console.error('Error:', error);
        }
    };

    return (
        <Container className="mt-5 content">
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="p-4 shadow-lg" style={{ borderRadius: '15px', backgroundColor: '#F8FAFF' }}>
                        <h2 className="text-center" style={{ fontFamily: 'Comic Sans MS', color: '#FF6F61' }}>
                            🎨 Find & Learn 🧠
                        </h2>
                        <p className="text-center" style={{ fontSize: '16px', fontFamily: 'Verdana', color: '#4B6584' }}>
                            Upload an image to discover fun facts about the objects you see!
                        </p>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group controlId="formFile" className="mb-4">
                                <Form.Label style={{ fontWeight: 'bold', fontSize: '16px', color: '#3867D6' }}>
                                    Upload Your Image:
                                </Form.Label>
                                <Form.Control 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleImageUpload} 
                                    ref={fileInputRef} 
                                    style={{ borderColor: '#FF6F61' }} 
                                />
                            </Form.Group>
                            <div className="text-center">
                                <Button 
                                    type="submit" 
                                    variant="success" 
                                    style={{ 
                                        backgroundColor: '#FF6F61', 
                                        borderColor: '#FF6F61', 
                                        fontSize: '16px',
                                        padding: '10px 25px',
                                        borderRadius: '50px',
                                        boxShadow: '0 4px 8px rgba(255, 111, 97, 0.3)'
                                    }}
                                >
                                    🕵️‍♂️ Detect Object
                                </Button>
                            </div>
                        </Form>

                        {error && (
                            <Alert className="mt-4" variant="danger" style={{ 
                                fontFamily: 'Comic Sans MS',
                                borderRadius: '10px',
                                borderLeft: '5px solid #dc3545'
                            }}>
                                {error}
                            </Alert>
                        )}

                        {imagePreview && (
                            <div className="mt-4 text-center">
                                <img 
                                    src={imagePreview} 
                                    alt="Uploaded" 
                                    style={{ 
                                        maxWidth: '60%', 
                                        height: 'auto', 
                                        borderRadius: '10px', 
                                        border: '3px solid #FF6F61',
                                        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)'
                                    }} 
                                />
                            </div>
                        )}

                        {detectedObjects.length > 0 && (
                            <div className="mt-4">
                                <h3 className="text-center mb-4" style={{
                                    color: '#3867D6',
                                    fontFamily: 'Comic Sans MS',
                                    textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                                }}>
                                    ✨ Discovered Objects ✨
                                </h3>
                                
                                <Accordion defaultActiveKey="0" className="mb-4">
                                    {detectedObjects.map((object, index) => (
                                        <Accordion.Item key={index} eventKey={index.toString()} 
                                            style={{ 
                                                border: '1px solid #FF6F61',
                                                borderRadius: '10px',
                                                marginBottom: '15px',
                                                overflow: 'hidden'
                                            }}>
                                            <Accordion.Header style={{ backgroundColor: '#FF6F61' }}>
                                                <div style={{ 
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    width: '100%'
                                                }}>
                                                    <span style={{
                                                        fontSize: '20px',
                                                        fontWeight: 'bold',
                                                        color: 'white',
                                                        flexGrow: 1
                                                    }}>
                                                        {object.name}
                                                    </span>
                                                    <span style={{
                                                        backgroundColor: 'white',
                                                        color: '#FF6F61',
                                                        borderRadius: '50%',
                                                        width: '30px',
                                                        height: '30px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        marginRight: '10px'
                                                    }}>
                                                        {index + 1}
                                                    </span>
                                                </div>
                                            </Accordion.Header>
                                            <Accordion.Body style={{ backgroundColor: '#F8FAFF' }}>
                                                <div className="mb-3" style={{
                                                    padding: '15px',
                                                    backgroundColor: 'white',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                                }}>
                                                    <h5 style={{ color: '#3867D6' }}>📝 Description</h5>
                                                    <p style={{ color: '#4B6584' }}>{object.description}</p>
                                                </div>
                                                
                                                <div style={{
                                                    padding: '15px',
                                                    backgroundColor: 'white',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                                }}>
                                                    <h5 style={{ color: '#3867D6' }}>🤯 Did You Know?</h5>
                                                    <ul style={{ listStyleType: 'none', paddingLeft: '0' }}>
                                                        {object.funFacts.map((fact, factIndex) => (
                                                            <li key={factIndex} style={{
                                                                padding: '10px',
                                                                marginBottom: '8px',
                                                                backgroundColor: '#f0f8ff',
                                                                borderRadius: '6px',
                                                                borderLeft: '3px solid #3867D6'
                                                            }}>
                                                                <span style={{ 
                                                                    display: 'inline-block',
                                                                    width: '25px',
                                                                    height: '25px',
                                                                    backgroundColor: '#FF6F61',
                                                                    color: 'white',
                                                                    borderRadius: '50%',
                                                                    textAlign: 'center',
                                                                    lineHeight: '25px',
                                                                    marginRight: '10px'
                                                                }}>
                                                                    {factIndex + 1}
                                                                </span>
                                                                {fact}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    ))}
                                </Accordion>
                            </div>
                        )}
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ObjectDetection;