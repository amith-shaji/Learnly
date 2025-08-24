import React, { useState, useEffect, useCallback } from 'react';
import { Accordion, Button, Form, ProgressBar, Card, Badge, Modal, Spinner, Alert, Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { Film, Puzzle, Book, StarFill, CheckCircle, EmojiFrown, Award, EmojiLaughing, InfoCircle } from 'react-bootstrap-icons';
import './LearningPath.css';

function LearningPath() {
  const [isLoad,setIsLoad]=useState(true);
  const [appState, setAppState] = useState({
    currentStep: 'initialAssessment',
    selectedLevels: {},
    learningPath: null,
    quizAnswers: {},
    completedModules: [],
    userLevel: 1,
    userPerformance: 0,
    userPreferences: {
      video: true,
      game: true,
      activity: true,
      experiment: true,
      articles: true,
    },
    isLoading: false,
    error: null,
    showModuleComplete: false,
    showPathComplete: false,
    firstTimeUser: true,
    scrapedContents: {}
  });

  const categories = ['Math', 'Science', 'Geography', 'History', 'Language Arts', 'Physical Education', 'Coding'];
  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Mastered'];
  const updateState = useCallback((updates) => {
    setAppState(prev => ({ ...prev, ...updates }));
  }, []);

  const fetchScrapedContent = useCallback(async (topicTitle, urls) => {
    if (!urls || urls.length === 0) return [];
  
    try {
      const results = await Promise.allSettled(
        urls.map(async (url) => {
          try {
            const response = await fetch('http://localhost:5002/api/scrape', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url })
            });
  
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
  
            const data = await response.json();
            return data;
  
          } catch (error) {
            console.error(`Error fetching URL (${url}):`, error);
            throw error;
          }
        })
      );
  
      const successfulResults = results
        .filter(result => result.status === 'fulfilled' && !result.value.error)
        .map(result => result.value);
  
      const failedResults = results
        .filter(result => result.status === 'rejected' || result.value?.error)
        .map(result => ({
          error: result.reason?.message || result.value?.error || 'Unknown error',
          url: urls[result.reason?.index] || 'Unknown URL'
        }));
  
      if (failedResults.length > 0) {
        console.warn(`Failed to fetch some Britannica content for ${topicTitle}:`, failedResults);
      }
  
      return successfulResults.flat();
    } catch (error) {
      console.error(`Error loading Britannica content for ${topicTitle}:`, error);
      return [];
    }
  }, []);


  const handleLearnMore = useCallback(async (topicTitle) => {
    if (appState.scrapedContents[topicTitle]) return;
    
    const topic = appState.learningPath?.topics.find(t => t.title === topicTitle);
    if (!topic) return;
    const britannicaResources = topic.resources.filter(r => r.type === 'britannica');
    if (britannicaResources.length === 0) return;
  
    updateState(prev => ({ ...prev, isLoading: true }));
  
    try {
      const urls = britannicaResources.flatMap(r => 
        Array.isArray(r.content) ? r.content : [r.content]
      );
      console.log(urls);
      const content = await fetchScrapedContent(topicTitle, urls);
      console.log("Fetched content:", content);
      setAppState(prev => ({
        ...prev,
        isLoading: false,
        scrapedContents: {
          ...prev.scrapedContents,
          [topicTitle]: content
        },
      }));
      setIsLoad(false);
      console.log(appState.scrapedContents);
    } catch (error) {
      console.error(`Error loading Britannica content for ${topicTitle}:`, error);
      updateState(prev => ({
        isLoading: false,
        error: `Failed to load Britannica content for ${topicTitle}`
      }));
    }
  }, [appState.learningPath, appState.scrapedContents, fetchScrapedContent, updateState]);

  const generateLearningPath = useCallback(async () => {
    updateState({ isLoading: true, error: null });
    setIsLoad(true);
    try {
      const response = await fetch('http://localhost:5000/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          levels: appState.selectedLevels,
          completed: appState.completedModules,
          performance: appState.userPerformance,
          preferences: appState.userPreferences
        })
      });

      if (!response.ok) throw new Error('Failed to generate path');

      const data = await response.json();
      updateState({
        learningPath: data.path,
        currentStep: 'learning',
        isLoading: false,
        firstTimeUser: false,
        scrapedContents: {} 
      });
    } catch (error) {
      updateState({ error: error.message, isLoading: false });
      console.error('Learning path generation error:', error);
    }
  }, [appState, updateState]);

  const calculatePerformance = useCallback(() => {
    if (appState.completedModules.length === 0) return 0;
    const totalScore = appState.completedModules.reduce((acc, module) => acc + (module.quizScore || 0), 0);
    return Math.round((totalScore / appState.completedModules.length));
  }, [appState.completedModules]);

  const handleQuizAnswer = useCallback((moduleIndex, questionIndex, answerIndex) => {
    setAppState(prev => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [`${moduleIndex}-${questionIndex}`]: answerIndex
      }
    }));
  }, []);

  const calculateModuleScore = useCallback((topic, topicIndex) => {
    if (!topic.quiz) return 0;
    return topic.quiz.reduce((score, question, qIndex) => {
      const answerKey = `${topicIndex}-${qIndex}`;
      return score + (appState.quizAnswers[answerKey] === question.correct ? 1 : 0);
    }, 0);
  }, [appState.quizAnswers]);

  const completeModule = useCallback(async (topicIndex) => {
    setIsLoad(true);
    if (!appState.learningPath) return;
    const topic = appState.learningPath.topics[topicIndex];
    const score = calculateModuleScore(topic, topicIndex);
    const percentage = Math.round((score / topic.quiz.length) * 100);
    const reward = percentage > 70 ? 1 : percentage > 40 ? 0 : -1;

    try {
      await fetch('http://localhost:5000/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reward })
      });
    } catch (error) {
      console.error('Feedback submission error:', error);
    }

    const newCompleted = [
      ...appState.completedModules,
      {
        title: topic.title,
        category: appState.learningPath.category,
        level: appState.learningPath.level,
        quizScore: percentage
      }
    ];

    const newPerformance = calculatePerformance();
    const levelChange = percentage > 70 ? 1 : percentage < 40 ? -1 : 0;
    const newLevel = Math.min(Math.max(appState.userLevel + levelChange, 1), 4);

    updateState({
      completedModules: newCompleted,
      userPerformance: newPerformance,
      userLevel: newLevel,
      showModuleComplete: true,
      quizAnswers: {}
    });

    const allCompleted = appState.learningPath.topics.every(t => 
      newCompleted.some(c => c.title === t.title)
    );

    if (allCompleted) {
      updateState({ showPathComplete: true });
    }
  }, [appState, calculatePerformance, calculateModuleScore, updateState]);

  const startNewPath = useCallback(() => {
    updateState({
      currentStep: 'learning',
      learningPath: null,
      showPathComplete: false,
      quizAnswers: {},
      scrapedContents: {}
    });
    generateLearningPath();
  }, [generateLearningPath, updateState]);

  const renderResourceIcon = (resourceType) => {
    const iconMap = {
      video: Film,
      game: Puzzle,
      activity: Book,
      experiment: Book,
      britannica: Book,
      default: Book
    };
    const IconComponent = iconMap[resourceType] || iconMap.default;
    return IconComponent ? <IconComponent className="resource-icon" /> : null;
  };

  const getvideoId = (videoUrl) =>{
    const videoId = videoUrl && videoUrl.includes('v=') 
    ? videoUrl.split('v=')[1].split('&')[0] 
    : null;
    return videoId;
  }

  const renderScrapedContent = (content) => {
    if (!content || content.length === 0) {
      return (
        <div className="text-center py-4">
          <InfoCircle size={32} className="mb-3 text-info" />
          <p className="text-muted">No additional content available for this topic.</p>
        </div>
      );
    }
  
    return (
      <div className="scraped-content">
        {content.map((section, sectionIndex) => (
          <div 
            key={sectionIndex} 
            className={`content-section mb-4 p-3 rounded ${sectionIndex % 2 === 0 ? 'bg-primary bg-opacity-10' : 'bg-success bg-opacity-10'}`}
            style={{ borderLeft: `4px solid ${sectionIndex % 2 === 0 ? '#0d6efd' : '#198754'}` }}
          >
            {section.heading && (
              <h5 
                className="section-heading mb-3" 
                style={{ 
                  color: sectionIndex % 2 === 0 ? '#0d6efd' : '#198754',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {sectionIndex % 2 === 0 ? (
                  <Film className="me-2" />
                ) : (
                  <Book className="me-2" />
                )}
                {section.heading}
              </h5>
            )}
            <div className="section-paragraphs">
              {section.paragraphs.map((para, paraIndex) => (
                <p 
                  key={paraIndex} 
                  className="mb-2"
                  style={{
                    color: '#333',
                    fontSize: '1.05rem',
                    lineHeight: '1.6'
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
            {sectionIndex < content.length - 1 && (
              <div className="text-center my-3">
                <div 
                  className="d-inline-block px-3 py-1 rounded-pill" 
                  style={{
                    backgroundColor: sectionIndex % 2 === 0 ? '#0d6efd20' : '#19875420',
                    color: sectionIndex % 2 === 0 ? '#0d6efd' : '#198754',
                    fontWeight: '500'
                  }}
                >
                  <StarFill className="me-1" />
                  Keep Learning!
                  <StarFill className="ms-1" />
                </div>
              </div>
            )}
          </div>
        ))}
        <div className="text-center mt-4">
          <Button variant="success" className="px-4 py-2">
            <EmojiLaughing className="me-2" />
            I Learned Something New!
          </Button>
        </div>
      </div>
    );
  };

  useEffect(() => {
    if (appState.currentStep === 'initialAssessment' && !appState.firstTimeUser) {
      generateLearningPath();
    }
  }, [appState.currentStep, appState.firstTimeUser, generateLearningPath]);

  const allCategoriesSelected = categories.every(category => appState.selectedLevels[category]);

  return (
    <div className="learning-path-container content">
      {appState.isLoading && (
        <div className="loading-overlay">
          <Spinner animation="border" variant="primary" />
          <p>Creating your personalized learning path...</p>
        </div>
      )}

      {appState.error && (
        <Alert variant="danger" onClose={() => updateState({ error: null })} dismissible>
          {appState.error}
        </Alert>
      )}

      <header className="learning-header text-center py-4">
        <h1 className="display-4">
          <span role="img" aria-label="world">🌍</span> Personalized Learning Path
        </h1>
        {appState.currentStep === 'learning' && (
          <div className="progress-section my-3">
            <ProgressBar now={appState.userPerformance} label={`${appState.userPerformance}%`} className="mb-2" />
            <Badge pill bg="info" className="level-badge">
              Level {appState.userLevel} <StarFill className="ms-1" />
            </Badge>
          </div>
        )}
      </header>

      <main className="learning-main py-4">
        <Container fluid>
          {appState.currentStep === 'initialAssessment' ? (
            <section className="assessment-section">
              <Row className="justify-content-center">
                <Col lg={10} xl={8}>
                  <Card className="shadow-sm mb-4">
                    <Card.Body className="p-4">
                      <h2 className="text-center mb-4">Let's Create Your Personalized Learning Journey</h2>
                      
                      <div className="preference-selection mb-5">
                        <h3 className="mb-3">Select your preferred learning styles:</h3>
                        <div className="preference-options d-flex flex-wrap gap-3" style={{marginLeft:'100px'}}>
                          {['video', 'game', 'activity', 'experiment', 'articles'].map(pref => (
                            <Form.Check 
                              key={pref}
                              type="checkbox"
                              id={`pref-${pref}`}
                              label={pref.charAt(0).toUpperCase() + pref.slice(1)}
                              checked={appState.userPreferences[pref] || false}
                              onChange={(e) => updateState({
                                userPreferences: {
                                  ...appState.userPreferences,
                                  [pref]: e.target.checked
                                }
                              })}
                              className="preference-checkbox"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="level-selection">
                        <h3 className="mb-4 text-center">Tell us your comfort level with each subject:</h3>
                        <Row className="g-4">
                          {categories.map(category => (
                            <Col key={category} md={6} lg={3}>
                              <Card className="h-100 shadow-sm">
                                <Card.Body className="text-center">
                                  <Card.Title className="mb-3">{category}</Card.Title>
                                  <div className="level-buttons d-grid gap-2">
                                    {skillLevels.map(level => (
                                      <Button
                                        key={level}
                                        variant={appState.selectedLevels[category] === level ? "primary" : "outline-primary"}
                                        onClick={() => updateState({
                                          selectedLevels: {
                                            ...appState.selectedLevels,
                                            [category]: level
                                          }
                                        })}
                                        size="sm"
                                      >
                                        {level}
                                      </Button>
                                    ))}
                                  </div>
                                </Card.Body>
                              </Card>
                            </Col>
                          ))}
                        </Row>
                      </div>

                      <div className="text-center mt-5">
                        <Button 
                          variant="success" 
                          size="lg"
                          onClick={generateLearningPath}
                          disabled={!allCategoriesSelected}
                          className="px-5"
                        >
                          Start My Learning Journey
                        </Button>
                        {!allCategoriesSelected && (
                          <p className="text-muted mt-2">
                            Please select a skill level for all subjects to continue
                          </p>
                        )}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </section>
          ) : (
            appState.learningPath && (
              <section className="path-content">
                <Card className="shadow-sm">
                  <Card.Body className="p-4">
                    <div className="path-header text-center mb-4">
                      <h2 className="display-6">
                        {appState.learningPath.category} - {appState.learningPath.level} Level
                      </h2>
                      <div className="path-meta d-flex justify-content-center gap-3 mt-3">
                        <Badge pill bg="secondary">{appState.learningPath.topics.length} Modules</Badge>
                        <Badge pill bg="info">Personalized</Badge>
                        <Badge pill bg="warning">Level {appState.userLevel}</Badge>
                      </div>
                    </div>

                    <Accordion className="module-accordion" defaultActiveKey="0">
                      {appState.learningPath.topics.map((topic, index) => {
                        const isCompleted = appState.completedModules.some(m => m.title === topic.title);
                        const score = topic.quiz ? calculateModuleScore(topic, index) : 0;
                        const maxScore = topic.quiz?.length || 1;
                        const hasBritannica = topic.resources.some(r => r.type === 'britannica');
                        
                        return (
                          <Accordion.Item key={index} eventKey={index.toString()} className="mb-3 shadow-sm">
                            <Accordion.Header className="module-header">
                              <div className="d-flex align-items-center w-100">
                                <span className="module-number me-3">{index + 1}</span>
                                <h3 className="mb-0 flex-grow-1">{topic.title}</h3>
                                {isCompleted ? (
                                  <div className="module-status d-flex align-items-center">
                                    <CheckCircle className="completed-icon me-2" />
                                    <span className="score">{Math.round((score/maxScore)*100)}%</span>
                                  </div>
                                ) : (
                                  <EmojiFrown className="incomplete-icon" />
                                )}
                              </div>
                            </Accordion.Header>
                            <Accordion.Body className="p-4">
                              <Tabs 
                                defaultActiveKey="resources" 
                                className="mb-4"
                                onSelect={(key) => {
                                  if (key === 'learnMore') {
                                    handleLearnMore(topic.title);
                                  }
                                }}
                              >
                                <Tab eventKey="resources" title="Resources" className="p-3">
                                  <div className="resources-container">
                                    {topic.resources
                                      .filter(resource => 
                                        appState.userPreferences[resource.type] && 
                                        resource.type !== 'britannica'
                                      )
                                      .map((resource, resIndex) => (
                                        <Card key={resIndex} className="mb-4 resource-card">
                                          <Card.Body>
                                            <div className="d-flex align-items-center mb-2">
                                              <div className="resource-icon me-2">
                                                {renderResourceIcon(resource.type)}
                                              </div>
                                              <h5 className="mb-0">{resource.title}</h5>
                                            </div>
                                            {resource.type === 'video' ? (
                                              <div className="ratio ratio-16x9">
                                                <iframe
                                                  title={resource.title}
                                                  src={`https://www.youtube.com/embed/${getvideoId(resource.content)}`}
                                                  allowFullScreen
                                                  className="rounded"
                                                />
                                              </div>
                                            ) : resource.type === 'game' ? (
                                              <div className="game-container">
                                                <p>{resource.content}</p>
                                              </div>
                                            ) : (
                                              <p className="mt-2">{resource.content}</p>
                                            )}
                                          </Card.Body>
                                        </Card>
                                    ))}
                                  </div>
                                </Tab>

                                {appState.userPreferences.articles && hasBritannica && (
                                  <Tab 
                                    eventKey="learnMore" 
                                    title="Learn More" 
                                    className="p-3"
                                    disabled={appState.isLoading}
                                  >
                                    {isLoad ? (
                                      <div className="text-center py-4">
                                        <Spinner animation="border" variant="primary" />
                                        <p>Loading Britannica content...</p>
                                      </div>
                                    ) : (
                                      renderScrapedContent(appState.scrapedContents[topic.title] || [])
                                    )}
                                  </Tab>
                                )}
                              </Tabs>

                              {topic.quiz && !isCompleted && (
                                <div className="quiz-section mt-4 pt-3 border-top">
                                  <h4 className="mb-3">Knowledge Check:</h4>
                                  <Form>
                                    {topic.quiz.map((question, qIndex) => (
                                      <Form.Group key={qIndex} className="quiz-question mb-4 p-3 bg-light rounded">
                                        <Form.Label className="fw-bold d-block mb-2">{question.question}</Form.Label>
                                        <div className="quiz-options">
                                          {question.options.map((option, optIndex) => (
                                            <Form.Check
                                              key={optIndex}
                                              type="radio"
                                              id={`question-${index}-${qIndex}-${optIndex}`}
                                              name={`question-${index}-${qIndex}`}
                                              label={option}
                                              value={optIndex}
                                              checked={appState.quizAnswers[`${index}-${qIndex}`] === optIndex}
                                              onChange={() => {
                                                handleQuizAnswer(index, qIndex, optIndex);
                                              }}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                e.nativeEvent.stopImmediatePropagation();
                                              }}
                                              className="quiz-option"
                                            />
                                          ))}
                                        </div>
                                      </Form.Group>
                                    ))}
                                  </Form>
                                </div>
                              )}

                              {!isCompleted && topic.quiz && (
                                <div className="module-actions text-center mt-4">
                                  <Button
                                    variant="primary"
                                    size="lg"
                                    onClick={() => completeModule(index)}
                                    disabled={topic.quiz.some((_, qIndex) => 
                                      appState.quizAnswers[`${index}-${qIndex}`] === undefined
                                    )}
                                  >
                                    Complete Module
                                  </Button>
                                </div>
                              )}
                            </Accordion.Body>
                          </Accordion.Item>
                        );
                      })}
                    </Accordion>

                    <div className="path-actions text-center mt-4">
                      <Button variant="outline-primary" size="lg" onClick={startNewPath}>
                        Try Another Path
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </section>
            )
          )}
        </Container>
      </main>

      <Modal show={appState.showModuleComplete} onHide={() => updateState({ showModuleComplete: false })} centered>
        <Modal.Header closeButton>
          <Modal.Title>Great Job! <EmojiLaughing /></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          You've successfully completed this module! Your learning path has been updated based on your performance.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => updateState({ showModuleComplete: false })}>
            Continue Learning
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={appState.showPathComplete} onHide={() => updateState({ showPathComplete: false })} centered>
        <Modal.Header closeButton>
          <Modal.Title>Path Complete! <Award /></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Congratulations! You've mastered the {appState.learningPath?.level} level in {appState.learningPath?.category}.</p>
          <p>Your overall performance: <strong>{appState.userPerformance}%</strong></p>
          <p>You've reached level <strong>{appState.userLevel}</strong>!</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => updateState({ showPathComplete: false })}>
            Review Path
          </Button>
          <Button variant="primary" onClick={startNewPath}>
            Start New Path
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
export default LearningPath;