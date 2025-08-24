import React, { useRef, useState, useEffect, useCallback } from 'react';
import * as tf from '@tensorflow/tfjs';
import { Button } from 'react-bootstrap';
import _ from 'lodash';

const Handwriting = () => {
    const canvasRef = useRef(null);
    const contextRef = useRef(null);
    const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDrawing, setIsDrawing] = useState(false);
    const [model, setModel] = useState(null);
    const [prediction, setPrediction] = useState(null);
    const [targetChar, setTargetChar] = useState(characters[0]);
    const [confidence, setConfidence] = useState(0);
    const [accuracy, setAccuracy] = useState(0);

    useEffect(() => {
        prepareCanvas();
        loadModel();
        setTargetChar(characters[currentIndex]);
    }, []);

    useEffect(() => {
        setTargetChar(characters[currentIndex]);
        clearCanvas();
    }, [currentIndex]);

    const loadModel = async () => {
        try {
            const loadedModel = await tf.loadLayersModel(`${process.env.PUBLIC_URL}/Models/Handwriting/model.json`);
            setModel(loadedModel);
        } catch (error) {
            console.error('Error loading model:', error);
            alert("Failed to load model. Please check the console for details.");
        }
    };

    const prepareCanvas = () => {
        const canvas = canvasRef.current;
        canvas.width = 300;
        canvas.height = 300;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        context.fillStyle = 'black';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.strokeStyle = 'red';
        context.lineWidth = 25;
        context.lineCap = 'round';
        contextRef.current = context;
        
    };

    const handleSpeak = () => {
        if (!prediction) return;
        
        if ('speechSynthesis' in window) {
            const synth = window.speechSynthesis;
            const utterance = new SpeechSynthesisUtterance(prediction);
            synth.speak(utterance);
        } else {
            alert("Text-to-speech is not supported in your browser.");
        }
    };

    const startDrawing = ({ nativeEvent }) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const x = nativeEvent.clientX - rect.left;
        const y = nativeEvent.clientY - rect.top;
        
        contextRef.current.beginPath();
        contextRef.current.moveTo(x, y);
        setIsDrawing(true);
      };

    const finishDrawing = () => {
        contextRef.current.closePath();
        setIsDrawing(false);
    };
    
    const getAdvice = (acc) => {
        if (acc >= 90) return { 
            message: "Perfect! You've mastered this character! 🎉", 
            color: "#4CAF50" 
        };
        if (acc >= 80) return { 
            message: "Almost there! Refine your strokes slightly. ✨", 
            color: "#FFA500" 
        };
        if (acc >= 70) return { 
            message: "Good start! Focus on the shape proportions. 🔍", 
            color: "#FFD700" 
        };
        return { 
            message: "Follow the guide carefully. 👀", 
            color: "#FF0000" 
        };
    };

    const predict = async () => {
        if (!model || !isDrawing) return;
    
        const canvas = canvasRef.current;
        const imageData = contextRef.current.getImageData(0, 0, canvas.width, canvas.height);
        const inputTensor = tf.browser.fromPixels(imageData)
            .mean(2)
            .div(255)
            .expandDims(-1);
        const resized = tf.image.resizeBilinear(inputTensor, [28, 28]);
        const batched = resized.expandDims(0); 
        const predictions = model.predict(batched);
        const predictedIndex = predictions.argMax(-1).dataSync()[0];
        const newConfidence = predictions.max().dataSync()[0];
        const predictedChar = characters[predictedIndex];
        
        const newAccuracy = predictedChar === targetChar ? newConfidence * 100 : 0;
        
        setPrediction(predictedChar);
        setConfidence(newConfidence * 100);
        setAccuracy(newAccuracy);
        
        tf.dispose([inputTensor, resized, batched, predictions]);
    };

    const throttledPredict = useCallback(_.throttle(predict, 100), [model, targetChar, isDrawing]);
    const draw = ({ nativeEvent }) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const x = nativeEvent.clientX - rect.left;
        const y = nativeEvent.clientY - rect.top;
        
        contextRef.current.lineTo(x, y);
        contextRef.current.stroke();
        throttledPredict();
    };

    const clearCanvas = () => {
        prepareCanvas();
        setPrediction(null);
        setConfidence(0);
        setAccuracy(0);
    };

    const handleNextCharacter = () => {
        setCurrentIndex(prev => (prev < characters.length - 1 ? prev + 1 : 0));
    };

    return (
        <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'flex-start',
            background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
            minHeight: '100vh',
            width: '90vw',
            marginLeft:'42px',
            padding: '21px',
            boxSizing: 'border-box'
        }}>

            <div style={{
                position: 'fixed',
                top: '500px',
                left: '350px',
                background: 'rgba(255,255,255,0.9)',
                padding: '15px 25px',
                borderRadius: '10px',
                boxShadow: '0 0 15px rgba(0,0,0,0.2)',
                zIndex: 2
            }}>
                <h3 style={{ margin: 0, color: '#ff6b6b' }}>Target</h3>
                <div style={{ fontSize: '2.5em', fontWeight: 'bold' }}>{targetChar}</div>
            </div>

            <div style={{
        position: 'fixed',
        top: '590px',
        right: '440px',
        background: 'rgba(255,255,255,0.9)',
        padding: '15px 30px',
        borderRadius: '10px',
        boxShadow: '0 0 15px rgba(0,0,0,0.2)',
        zIndex: 2,
        width: '440px'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '120px' }}>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Accuracy</div>
                <div style={{ 
                    width: '100%',
                    height: '8px',
                    background: '#eee',
                    borderRadius: '4px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: `${accuracy}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #00b7c2, #ff6b6b)',
                        transition: 'width 0.1s ease'
                    }}/>
                </div>
            </div>
            <div style={{ fontSize: '1.5em', fontWeight: 'bold' }}>{accuracy.toFixed(1)}%</div>
        </div>
        <div style={{ 
            color: getAdvice(accuracy).color, 
            fontWeight: 'bold', 
            marginTop: '10px', 
            fontSize: '0.9em',
            textAlign: 'center'
        }}>
            {getAdvice(accuracy).message}
        </div>
    </div>
            <div style={{
                position: 'fixed',
                top: '500px',
                right: '120px',
                background: 'rgba(255,255,255,0.9)',
                padding: '15px 25px',
                borderRadius: '10px',
                boxShadow: '0 0 15px rgba(0,0,0,0.2)',
                zIndex: 2
            }}>
                <h3 style={{ margin: 0, color: '#00b7c2' }}>Prediction</h3>
                <div style={{ fontSize: '2.5em', fontWeight: 'bold' }}>{prediction || '?'}</div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>
                    Confidence: {confidence.toFixed(1)}%
                </div>
            </div>

            <h1 style={{ 
                fontSize: '2.5rem', 
                color: 'white', 
                margin: '20px 0',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}>
                ✍️ Writing Wizard
            </h1>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '30px',
                marginTop: '50px',
                width: '100%',
                maxWidth: '1200px'
            }}>
                <iframe
                    width="300"
                    height="200"
                    src="https://www.youtube.com/embed/C7oebqj3PCY"
                    title="Writing Tutorial"
                    style={{ 
                        borderRadius: '15px',
                        boxShadow: '0 0 20px rgba(0,0,0,0.3)',
                        border: '3px solid white'
                    }}
                    allowFullScreen
                />

                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseUp={finishDrawing}
                    onMouseMove={draw}
                    style={{ 
                        border: '5px solid white',
                        borderRadius: '15px',
                        boxShadow: '0 0 20px rgba(255,255,255,0.3)',
                        background: 'black',
                    }}
                />

                <iframe
                    width="300"
                    height="200"
                    src="https://www.youtube.com/embed/qSwNrgnl3jw"
                    title="Writing Tutorial"
                    style={{ 
                        borderRadius: '15px',
                        boxShadow: '0 0 20px rgba(0,0,0,0.3)',
                        border: '3px solid white'
                    }}
                    allowFullScreen
                />
            </div>

            <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                <Button 
                    onClick={clearCanvas}
                    style={{
                        background: 'linear-gradient(45deg, #ff6b6b, #ff9a9e)',
                        border: 'none',
                        padding: '12px 30px',
                        fontSize: '1.1rem',
                        borderRadius: '25px'
                    }}
                >
                    Clear Canvas
                </Button>
                <Button 
                    onClick={handleNextCharacter}
                    style={{
                        background: 'linear-gradient(45deg, #00b7c2, #00c9b7)',
                        border: 'none',
                        padding: '12px 30px',
                        fontSize: '1.1rem',
                        borderRadius: '25px'
                    }}
                >
                    Next Character →
                </Button>
                <Button 
                    onClick={handleSpeak}
                    disabled={!prediction}
                    style={{
                        background: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
                        border: 'none',
                        padding: '12px 30px',
                        fontSize: '1.1rem',
                        borderRadius: '25px'
                    }}
                >
                    🔊 Speak
                </Button>
            </div>
        </div>
    );
};

export default Handwriting;