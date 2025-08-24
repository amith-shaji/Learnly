import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import './Login.css';
import Resources from './Resources';

const Library = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [section, setSection] = useState('resources');
    const [content, setContent] = useState([]);
    const location = useLocation();

    const fetchContent = async () => {
        try {
            let response;
            if (section === 'videos') {
                response = await axios.get(`http://localhost:5000/api/${section}?q=${searchTerm}`);
            } else if (section === 'resources') {
                response = await axios.get(``);
                console.log(response.data);
            } else if (section === 'stories') {
                response = await axios.get(`https://gutendex.com/books/?search=${searchTerm}`);
            }
            if (section === 'stories' || section ==="experiments") {
                setContent(response.data.results || []);
            }
            else if(section === 'resources'){
                setContent(response.data.results || []);
            }
            else{
                setContent(response.data);
            }
        } catch (error) {
            console.error(`Error fetching ${section}:`, error);
        }
    };

    useEffect(() => {
        setSearchTerm('');
        setContent([]);
    }, [location]);

    useEffect(() => {
        setContent([]);
        fetchContent();
    }, [section]);

    return (
        <div className="container content">
            <h1 className="text-center mb-4">Content Library</h1>

            <div className="mb-4">
                <label htmlFor="section-select" className="form-label">
                    Select a Section:
                </label>
                <select
                    id="section-select"
                    className="form-select"
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                >
                    <option value="resources">Educational Resources</option>
                    <option value="videos">Videos</option>
                    <option value="stories">Stories</option>
                </select>
            </div>

            <div className="input-group mb-4">
                <input
                    type="text"
                    className="form-control"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={`Search in ${section}...`}
                />
                <button className="btn btn-primary" onClick={fetchContent}>Search</button>
            </div>

            <div className="content-grid">
            {section === 'videos' && (
    <div className="row row-cols-1 row-cols-md-3 g-4">
        {content.map((video) => {
            const videoId = video.videoUrl && video.videoUrl.includes('v=') 
                ? video.videoUrl.split('v=')[1].split('&')[0] 
                : null;

            return (
                <div key={video.videoUrl} className="col">
                    <div className="card h-100 shadow-sm video-card">
                        <div className="card-img-top video-thumbnail">
                            {videoId && (
                                <iframe
                                    width="100%"
                                    height="200"
                                    src={`https://www.youtube.com/embed/${videoId}`}
                                    title={video.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            )}
                        </div>
                        <div className="card-body">
                            <h5 className="card-title text-primary">{video.title}</h5>
                            <p className="card-text text-muted">{video.description}</p>
                        </div>
                        <div className="card-footer bg-transparent border-top-0">
                            <a
                                href={video.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-success btn-sm w-100"
                            >
                                Watch on YouTube
                            </a>
                        </div>
                    </div>
                </div>
            );
        })}
    </div>
)}

                {section === 'resources' && <Resources content={content}/>}

{section === 'stories' && (
    <div className="row row-cols-1 row-cols-md-3 g-4">
        {content.map((story) => (
            <div key={story.id} className="col">
                <div className="card h-100 shadow-sm">
                    <div className="card-body">
                        <h5 className="card-title text-primary">{story.title || 'Untitled Story'}</h5>
                        <p className="card-text text-muted">
                            <strong>Author:</strong> {story.authors?.map((author) => author.name).join(', ') || 'Unknown Author'}
                        </p>
                        <div className="d-grid gap-2">
                            <a
                                href={story.formats?.['text/html'] || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-success btn-sm"
                            >
                                Read Story
                            </a>
                        </div>
                    </div>
                    <div className="card-footer bg-transparent border-top-0">
                        <small className="text-muted">Available in HTML format</small>
                    </div>
                </div>
            </div>
        ))}
    </div>
)}
            </div>
        </div>
    );
};

export default Library;