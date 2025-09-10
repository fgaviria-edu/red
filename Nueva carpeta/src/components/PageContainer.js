
import React from 'react';

const PageContainer = () => {
    const toggleAccordion = (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('w3-show');
    };

    const closeAlert = (e) => {
        const parent = e.target.closest('.w3-display-container');
        if (parent) parent.style.display = 'none';
    };

    return (
        <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
            <div className="w3-row">
                {/* Left Column */}
                <div className="w3-col m3">
                    {/* Profile */}
                    <div className="w3-card w3-round w3-white">
                        <div className="w3-container">
                            <h4 className="w3-center">My Profile</h4>
                            <p className="w3-center">
                                <img
                                    src="https://www.w3schools.com/w3images/avatar3.png"
                                    className="w3-circle"
                                    style={{ height: '106px', width: '106px' }}
                                    alt="Avatar"
                                />
                            </p>
                            <hr />
                            <p><i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i> Designer, UI</p>
                            <p><i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i> London, UK</p>
                            <p><i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i> April 1, 1988</p>
                        </div>
                    </div>
                    <br />

                    {/* Accordion */}
                    <div className="w3-card w3-round">
                        <div className="w3-white">
                            <button onClick={() => toggleAccordion('Demo1')} className="w3-button w3-block w3-theme-l1 w3-left-align">
                                <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My Groups
                            </button>
                            <div id="Demo1" className="w3-hide w3-container">
                                <p>Some text..</p>
                            </div>
                            <button onClick={() => toggleAccordion('Demo2')} className="w3-button w3-block w3-theme-l1 w3-left-align">
                                <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My Events
                            </button>
                            <div id="Demo2" className="w3-hide w3-container">
                                <p>Some other text..</p>
                            </div>
                            <button onClick={() => toggleAccordion('Demo3')} className="w3-button w3-block w3-theme-l1 w3-left-align">
                                <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
                            </button>
                            <div id="Demo3" className="w3-hide w3-container">
                                <div className="w3-row-padding">
                                    <br />
                                    {[
                                        'lights.jpg',
                                        'nature.jpg',
                                        'mountains.jpg',
                                        'forest.jpg',
                                        'nature.jpg',
                                        'snow.jpg',
                                    ].map((img, i) => (
                                        <div className="w3-half" key={i}>
                                            <img
                                                src={`https://www.w3schools.com/w3images/${img}`}
                                                style={{ width: '100%' }}
                                                className="w3-margin-bottom"
                                                alt=""
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />

                    {/* Interests */}
                    <div className="w3-card w3-round w3-white w3-hide-small">
                        <div className="w3-container">
                            <p>Interests</p>
                            <p>
                                {[
                                    'News', 'W3Schools', 'Labels', 'Games', 'Friends', 'Games',
                                    'Friends', 'Food', 'Design', 'Art', 'Photos',
                                ].map((tag, i) => (
                                    <span key={i} className={`w3-tag w3-small w3-theme-${['d5','d4','d3','d2','d1','', 'l1','l2','l3','l4','l5'][i]}`}>
                                        {tag}
                                    </span>
                                ))}
                            </p>
                        </div>
                    </div>
                    <br />

                    {/* Alert Box */}
                    <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
                        <span onClick={closeAlert} className="w3-button w3-theme-l3 w3-display-topright">
                            <i className="fa fa-remove"></i>
                        </span>
                        <p><strong>Hey!</strong></p>
                        <p>People are looking at your profile. Find out who.</p>
                    </div>
                </div>

                {/* Middle Column */}
                <div className="w3-col m7">
                    <div className="w3-row-padding">
                        <div className="w3-col m12">
                            <div className="w3-card w3-round w3-white">
                                <div className="w3-container w3-padding">
                                    <h6 className="w3-opacity">Social Media template by w3.css</h6>
                                    <p contentEditable className="w3-border w3-padding">Status: Feeling Blue</p>
                                    <button type="button" className="w3-button w3-theme">
                                        <i className="fa fa-pencil"></i> Post
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Posts */}
                    {[
                        {
                            name: 'John Doe',
                            time: '1 min',
                            avatar: 'avatar2.png',
                            text: 'Lorem ipsum dolor sit amet...',
                            images: ['lights.jpg', 'nature.jpg'],
                        },
                        {
                            name: 'Jane Doe',
                            time: '16 min',
                            avatar: 'avatar5.png',
                            text: 'Lorem ipsum dolor sit amet...',
                            images: [],
                        },
                        {
                            name: 'Angie Jane',
                            time: '32 min',
                            avatar: 'avatar6.png',
                            text: 'Have you seen this?',
                            images: ['nature.jpg'],
                        }
                    ].map((post, i) => (
                        <div key={i} className="w3-container w3-card w3-white w3-round w3-margin">
                            <br />
                            <img src={`https://www.w3schools.com/w3images/${post.avatar}`} alt="Avatar" className="w3-left w3-circle w3-margin-right" style={{ width: '60px' }} />
                            <span className="w3-right w3-opacity">{post.time}</span>
                            <h4>{post.name}</h4><br />
                            <hr className="w3-clear" />
                            <p>{post.text}</p>
                            {post.images.length > 0 && (
                                <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
                                    {post.images.map((img, j) => (
                                        <div key={j} className="w3-half">
                                            <img src={`https://www.w3schools.com/w3images/${img}`} style={{ width: '100%' }} alt="" className="w3-margin-bottom" />
                                        </div>
                                    ))}
                                </div>
                            )}
                            <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
                                <i className="fa fa-thumbs-up"></i> Like
                            </button>
                            <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
                                <i className="fa fa-comment"></i> Comment
                            </button>
                        </div>
                    ))}
                </div>

                {/* Right Column */}
                <div className="w3-col m2">
                    <div className="w3-card w3-round w3-white w3-center">
                        <div className="w3-container">
                            <p>Upcoming Events:</p>
                            <img src="https://www.w3schools.com/w3images/forest.jpg" alt="Forest" style={{ width: '100%' }} />
                            <p><strong>Holiday</strong></p>
                            <p>Friday 15:00</p>
                            <p><button className="w3-button w3-block w3-theme-l4">Info</button></p>
                        </div>
                    </div>
                    <br />

                    <div className="w3-card w3-round w3-white w3-center">
                        <div className="w3-container">
                            <p>Friend Request</p>
                            <img src="https://www.w3schools.com/w3images/avatar6.png" alt="Avatar" style={{ width: '50%' }} /><br />
                            <span>Jane Doe</span>
                            <div className="w3-row">
                                <div className="w3-col s6">
                                    <button className="w3-button w3-block w3-theme-l4">Accept</button>
                                </div>
                                <div className="w3-col s6">
                                    <button className="w3-button w3-block w3-theme-l4">Decline</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <br />
                </div>
            </div>
        </div>
    );
};

export default PageContainer;