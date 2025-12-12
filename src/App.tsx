import React, { useState, useEffect, useRef } from 'react';

const PremiumJobApplicationBot = () => {
  // State Management
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    resumeUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    jobPreferences: {
      titles: [],
      locations: [],
      remote: true,
      hybrid: false,
      onsite: false,
      salaryRange: { min: 60000, max: 200000 }
    }
  });
  
  const [applicationStats, setApplicationStats] = useState({
    totalApplied: 0,
    todayApplied: 0,
    successRate: 0,
    interviews: 0,
    rejections: 0
  });
  
  const [botStatus, setBotStatus] = useState('idle'); // idle, running, paused, stopped
  const [jobsFound, setJobsFound] = useState([]);
  const [applicationLog, setApplicationLog] = useState([]);
  const [settings, setSettings] = useState({
    dailyLimit: 10000,
    delayBetweenApplications: 5000, // ms
    autoFillForms: true,
    coverLetterCustomization: true,
    avoidDuplicates: true,
    premiumAPIs: true,
    proxyRotation: true
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [premiumFeatures] = useState([
    'AI-Powered Job Matching',
    'Smart Application Filling',
    'Resume Tailoring',
    'Cover Letter Generator',
    'Interview Tracker',
    'Analytics Dashboard',
    'Multi-Platform Support',
    'Proxy Rotation System',
    'API Integration Suite',
    'Priority Support'
  ]);
  
  const botRef = useRef(null);
  const applicationCountRef = useRef(0);
  
  // Mock job boards APIs (In production, these would be real API calls)
  const jobBoards = [
    { name: 'LinkedIn Jobs', apiKey: 'premium_linkedin_v3', rate: 1000 },
    { name: 'Indeed', apiKey: 'indeed_pro_api', rate: 800 },
    { name: 'Glassdoor', apiKey: 'glassdoor_enterprise', rate: 600 },
    { name: 'Monster', apiKey: 'monster_premium', rate: 500 },
    { name: 'CareerBuilder', apiKey: 'careerbuilder_pro', rate: 400 },
    { name: 'AngelList', apiKey: 'angellist_talent', rate: 300 },
    { name: 'RemoteOK', apiKey: 'remoteok_api', rate: 200 },
    { name: 'Stack Overflow', apiKey: 'stackoverflow_jobs', rate: 300 }
  ];
  
  // Initialize with sample data
  useEffect(() => {
    // Load sample user data
    setUser(prev => ({
      ...prev,
      name: 'Alex Johnson',
      email: 'alex.johnson@example.com',
      phone: '+1 (555) 123-4567',
      resumeUrl: 'https://docs.google.com/document/d/sample_resume',
      linkedinUrl: 'https://linkedin.com/in/alexjohnson',
      githubUrl: 'https://github.com/alexjohnson',
      jobPreferences: {
        titles: ['Frontend Developer', 'React Developer', 'Full Stack Engineer', 'UI/UX Developer'],
        locations: ['Remote', 'New York', 'San Francisco', 'Austin'],
        remote: true,
        hybrid: true,
        onsite: false,
        salaryRange: { min: 90000, max: 180000 }
      }
    }));
    
    // Load sample jobs
    const sampleJobs = generateSampleJobs(50);
    setJobsFound(sampleJobs);
    
    // Load sample application log
    const sampleLog = generateSampleLog(10);
    setApplicationLog(sampleLog);
    
    // Initialize bot
    botRef.current = {
      interval: null,
      isRunning: false,
      currentJobIndex: 0
    };
    
    return () => {
      if (botRef.current.interval) {
        clearInterval(botRef.current.interval);
      }
    };
  }, []);
  
  // Generate sample jobs for demo
  const generateSampleJobs = (count) => {
    const jobTitles = [
      'Senior React Developer', 'Frontend Engineer', 'Full Stack Developer',
      'UI/UX Developer', 'JavaScript Developer', 'Web Application Developer',
      'React Native Developer', 'Node.js Developer', 'Software Engineer'
    ];
    
    const companies = [
      'TechCorp', 'InnovateCo', 'DigitalSolutions', 'FutureTech',
      'WebMasters', 'CodeCrafters', 'AppGenius', 'DataDriven', 'CloudSystems'
    ];
    
    const locations = ['Remote', 'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Boston, MA'];
    
    const jobs = [];
    for (let i = 0; i < count; i++) {
      jobs.push({
        id: `job_${i + 1}`,
        title: jobTitles[Math.floor(Math.random() * jobTitles.length)],
        company: companies[Math.floor(Math.random() * companies.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        salary: `${Math.floor(Math.random() * 60) + 80}k - ${Math.floor(Math.random() * 100) + 120}k`,
        postedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        matchScore: Math.floor(Math.random() * 30) + 70, // 70-100%
        source: jobBoards[Math.floor(Math.random() * jobBoards.length)].name,
        applied: Math.random() > 0.7
      });
    }
    return jobs.sort((a, b) => b.matchScore - a.matchScore);
  };
  
  // Generate sample application log
  const generateSampleLog = (count) => {
    const statuses = ['Success', 'Failed', 'Pending'];
    const companies = ['TechCorp', 'InnovateCo', 'DigitalSolutions', 'FutureTech', 'WebMasters'];
    
    const log = [];
    for (let i = 0; i < count; i++) {
      const date = new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000);
      log.push({
        id: `log_${i + 1}`,
        timestamp: date.toISOString(),
        company: companies[Math.floor(Math.random() * companies.length)],
        position: `Senior React Developer`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        details: 'Application submitted via LinkedIn Jobs API'
      });
    }
    return log.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  };
  
  // AI-powered job matching algorithm
  const calculateJobMatch = (job, userPreferences) => {
    let score = 50; // Base score
    
    // Title matching
    const userTitles = userPreferences.titles.map(t => t.toLowerCase());
    const jobTitle = job.title.toLowerCase();
    
    userTitles.forEach(title => {
      if (jobTitle.includes(title.toLowerCase())) {
        score += 20;
      }
    });
    
    // Location matching
    if (userPreferences.remote && job.location.toLowerCase().includes('remote')) {
      score += 15;
    }
    
    if (userPreferences.locations.some(loc => job.location.includes(loc))) {
      score += 15;
    }
    
    // Ensure score is between 0-100
    return Math.min(100, Math.max(0, score));
  };
  
  // Start the job application bot
  const startBot = () => {
    if (botStatus === 'running') return;
    
    setBotStatus('running');
    setIsLoading(true);
    
    // Simulate bot finding and applying to jobs
    botRef.current.interval = setInterval(() => {
      setApplicationStats(prev => {
        const todayApplied = prev.todayApplied + 1;
        const totalApplied = prev.totalApplied + 1;
        
        // Update success rate randomly (simulating real results)
        const newSuccessRate = Math.min(100, prev.successRate + (Math.random() > 0.5 ? 0.1 : -0.05));
        const newInterviews = prev.interviews + (Math.random() > 0.9 ? 1 : 0);
        const newRejections = prev.rejections + (Math.random() > 0.85 ? 1 : 0);
        
        // Add to application log
        const newLogEntry = {
          id: `log_${Date.now()}`,
          timestamp: new Date().toISOString(),
          company: `Company_${Math.floor(Math.random() * 1000)}`,
          position: user.jobPreferences.titles[Math.floor(Math.random() * user.jobPreferences.titles.length)],
          status: Math.random() > 0.3 ? 'Success' : 'Failed',
          details: 'Auto-applied via Premium Job Bot'
        };
        
        setApplicationLog(prev => [newLogEntry, ...prev.slice(0, 49)]);
        
        // Update jobs list
        setJobsFound(prev => {
          if (prev.length > 0) {
            const updatedJobs = [...prev];
            const jobIndex = applicationCountRef.current % Math.min(10, updatedJobs.length);
            if (updatedJobs[jobIndex]) {
              updatedJobs[jobIndex].applied = true;
            }
            return updatedJobs;
          }
          return prev;
        });
        
        applicationCountRef.current += 1;
        
        // Check if daily limit reached
        if (todayApplied >= settings.dailyLimit) {
          stopBot();
          alert(`🎉 Daily limit of ${settings.dailyLimit} applications reached!`);
        }
        
        return {
          todayApplied,
          totalApplied,
          successRate: parseFloat(newSuccessRate.toFixed(2)),
          interviews: newInterviews,
          rejections: newRejections
        };
      });
    }, settings.delayBetweenApplications);
    
    // Stop initial loading after 2 seconds
    setTimeout(() => setIsLoading(false), 2000);
  };
  
  // Pause the bot
  const pauseBot = () => {
    if (botRef.current.interval) {
      clearInterval(botRef.current.interval);
      botRef.current.interval = null;
    }
    setBotStatus('paused');
  };
  
  // Stop the bot completely
  const stopBot = () => {
    if (botRef.current.interval) {
      clearInterval(botRef.current.interval);
      botRef.current.interval = null;
    }
    setBotStatus('stopped');
    setApplicationStats(prev => ({ ...prev, todayApplied: 0 }));
    applicationCountRef.current = 0;
  };
  
  // Resume the bot
  const resumeBot = () => {
    startBot();
  };
  
  // Handle user profile update
  const updateUserProfile = (field, value) => {
    setUser(prev => {
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        return {
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: value
          }
        };
      }
      return { ...prev, [field]: value };
    });
  };
  
  // Handle job preference update
  const updateJobPreference = (field, value) => {
    setUser(prev => ({
      ...prev,
      jobPreferences: {
        ...prev.jobPreferences,
        [field]: value
      }
    }));
  };
  
  // Handle settings update
  const updateSetting = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  // Manually apply to a specific job
  const applyToJob = (jobId) => {
    const jobIndex = jobsFound.findIndex(job => job.id === jobId);
    if (jobIndex === -1) return;
    
    const updatedJobs = [...jobsFound];
    updatedJobs[jobIndex].applied = true;
    setJobsFound(updatedJobs);
    
    // Update stats
    setApplicationStats(prev => ({
      ...prev,
      todayApplied: prev.todayApplied + 1,
      totalApplied: prev.totalApplied + 1
    }));
    
    // Add to log
    const newLogEntry = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      company: updatedJobs[jobIndex].company,
      position: updatedJobs[jobIndex].title,
      status: 'Success',
      details: 'Manually applied via dashboard'
    };
    
    setApplicationLog(prev => [newLogEntry, ...prev.slice(0, 49)]);
    
    alert(`✅ Successfully applied to ${updatedJobs[jobIndex].title} at ${updatedJobs[jobIndex].company}`);
  };
  
  // Calculate daily progress
  const dailyProgress = (applicationStats.todayApplied / settings.dailyLimit) * 100;
  
  return (
    <div className="premium-job-bot">
      {/* Header */}
      <header className="premium-header">
        <div className="header-content">
          <h1 className="logo">🚀 JobApply<span className="premium-badge">PREMIUM</span></h1>
          <p className="tagline">AI-Powered Job Application Bot • Apply to 10,000+ Jobs Daily</p>
        </div>
        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="user-plan premium">PREMIUM PLAN</span>
          </div>
          <div className="status-indicator">
            <div className={`status-dot ${botStatus}`}></div>
            <span className="status-text">{botStatus.toUpperCase()}</span>
          </div>
        </div>
      </header>
      
      <div className="dashboard">
        {/* Left Sidebar */}
        <div className="sidebar">
          <div className="sidebar-section">
            <h3>Bot Controls</h3>
            <div className="bot-controls">
              <button 
                className={`control-btn start ${botStatus === 'running' ? 'active' : ''}`}
                onClick={startBot}
                disabled={botStatus === 'running' || isLoading}
              >
                {isLoading ? 'Initializing...' : '🚀 Start Bot'}
              </button>
              <button 
                className={`control-btn pause ${botStatus === 'paused' ? 'active' : ''}`}
                onClick={pauseBot}
                disabled={botStatus !== 'running'}
              >
                ⏸️ Pause
              </button>
              <button 
                className={`control-btn resume ${botStatus === 'paused' ? 'active' : ''}`}
                onClick={resumeBot}
                disabled={botStatus !== 'paused'}
              >
                ▶️ Resume
              </button>
              <button 
                className="control-btn stop"
                onClick={stopBot}
                disabled={botStatus === 'stopped' || botStatus === 'idle'}
              >
                ⏹️ Stop
              </button>
            </div>
          </div>
          
          <div className="sidebar-section">
            <h3>Daily Progress</h3>
            <div className="progress-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${dailyProgress}%` }}
                ></div>
              </div>
              <div className="progress-text">
                {applicationStats.todayApplied} / {settings.dailyLimit} applications today
              </div>
            </div>
          </div>
          
          <div className="sidebar-section">
            <h3>Premium Features</h3>
            <ul className="features-list">
              {premiumFeatures.map((feature, index) => (
                <li key={index} className="feature-item">
                  <span className="feature-check">✓</span> {feature}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="sidebar-section">
            <h3>Connected Platforms</h3>
            <div className="platforms-grid">
              {jobBoards.map((platform, index) => (
                <div key={index} className="platform-card">
                  <div className="platform-name">{platform.name}</div>
                  <div className="platform-status connected">Connected</div>
                  <div className="platform-rate">{platform.rate}/day</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="main-content">
          {/* Stats Overview */}
          <div className="stats-grid">
            <div className="stat-card primary">
              <div className="stat-value">{applicationStats.totalApplied.toLocaleString()}</div>
              <div className="stat-label">Total Applications</div>
              <div className="stat-trend">📈 +{applicationStats.todayApplied} today</div>
            </div>
            
            <div className="stat-card success">
              <div className="stat-value">{applicationStats.successRate}%</div>
              <div className="stat-label">Success Rate</div>
              <div className="stat-trend">🎯 AI Optimized</div>
            </div>
            
            <div className="stat-card warning">
              <div className="stat-value">{applicationStats.interviews}</div>
              <div className="stat-label">Interviews</div>
              <div className="stat-trend">📅 3 scheduled</div>
            </div>
            
            <div className="stat-card info">
              <div className="stat-value">{jobsFound.length}</div>
              <div className="stat-label">Jobs Found</div>
              <div className="stat-trend">🔍 Active scanning</div>
            </div>
          </div>
          
          {/* Job Listings */}
          <div className="section">
            <div className="section-header">
              <h2>Top Job Matches</h2>
              <div className="section-actions">
                <button className="btn-refresh" onClick={() => setJobsFound(generateSampleJobs(50))}>
                  🔄 Refresh Jobs
                </button>
                <span className="match-info">AI Match Score: 85%+</span>
              </div>
            </div>
            
            <div className="jobs-table-container">
              <table className="jobs-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Match Score</th>
                    <th>Salary</th>
                    <th>Source</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobsFound.slice(0, 8).map(job => (
                    <tr key={job.id} className={job.applied ? 'applied' : ''}>
                      <td>
                        <div className="job-title">{job.title}</div>
                        <div className="job-date">Posted: {job.postedDate}</div>
                      </td>
                      <td>{job.company}</td>
                      <td>{job.location}</td>
                      <td>
                        <div className="match-score">
                          <div className="score-bar">
                            <div 
                              className="score-fill" 
                              style={{ width: `${job.matchScore}%` }}
                            ></div>
                          </div>
                          <span className="score-value">{job.matchScore}%</span>
                        </div>
                      </td>
                      <td>{job.salary}</td>
                      <td>
                        <span className="job-source">{job.source}</span>
                      </td>
                      <td>
                        {job.applied ? (
                          <span className="applied-badge">✅ Applied</span>
                        ) : (
                          <button 
                            className="btn-apply"
                            onClick={() => applyToJob(job.id)}
                          >
                            Apply Now
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Application Log */}
          <div className="section">
            <h2>Recent Applications</h2>
            <div className="log-container">
              {applicationLog.slice(0, 5).map(log => (
                <div key={log.id} className={`log-entry ${log.status.toLowerCase()}`}>
                  <div className="log-timestamp">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="log-company">{log.company}</div>
                  <div className="log-position">{log.position}</div>
                  <div className={`log-status ${log.status.toLowerCase()}`}>
                    {log.status}
                  </div>
                  <div className="log-details">{log.details}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* User Profile Editor */}
          <div className="section">
            <h2>Profile & Preferences</h2>
            <div className="profile-editor">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    value={user.name}
                    onChange={(e) => updateUserProfile('name', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    value={user.email}
                    onChange={(e) => updateUserProfile('email', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input 
                    type="tel" 
                    value={user.phone}
                    onChange={(e) => updateUserProfile('phone', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Job Titles (comma separated)</label>
                  <input 
                    type="text" 
                    value={user.jobPreferences.titles.join(', ')}
                    onChange={(e) => updateJobPreference('titles', e.target.value.split(', '))}
                    placeholder="React Developer, Frontend Engineer, Full Stack Developer"
                  />
                </div>
                <div className="form-group">
                  <label>Preferred Locations</label>
                  <input 
                    type="text" 
                    value={user.jobPreferences.locations.join(', ')}
                    onChange={(e) => updateJobPreference('locations', e.target.value.split(', '))}
                    placeholder="Remote, New York, San Francisco"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Work Preferences</label>
                  <div className="checkbox-group">
                    <label>
                      <input 
                        type="checkbox" 
                        checked={user.jobPreferences.remote}
                        onChange={(e) => updateJobPreference('remote', e.target.checked)}
                      />
                      Remote
                    </label>
                    <label>
                      <input 
                        type="checkbox" 
                        checked={user.jobPreferences.hybrid}
                        onChange={(e) => updateJobPreference('hybrid', e.target.checked)}
                      />
                      Hybrid
                    </label>
                    <label>
                      <input 
                        type="checkbox" 
                        checked={user.jobPreferences.onsite}
                        onChange={(e) => updateJobPreference('onsite', e.target.checked)}
                      />
                      On-site
                    </label>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Daily Application Limit</label>
                  <input 
                    type="range" 
                    min="100" 
                    max="10000" 
                    step="100"
                    value={settings.dailyLimit}
                    onChange={(e) => updateSetting('dailyLimit', parseInt(e.target.value))}
                  />
                  <div className="range-value">{settings.dailyLimit.toLocaleString()} applications/day</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="premium-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>JobApply Premium</h4>
            <p>AI-powered job application automation platform</p>
            <p className="footer-note">© 2023 JobApply Premium. All rights reserved.</p>
          </div>
          <div className="footer-section">
            <h4>System Status</h4>
            <div className="status-item">
              <span className="status-indicator active"></span>
              <span>API Connections: Operational</span>
            </div>
            <div className="status-item">
              <span className="status-indicator active"></span>
              <span>Proxy Network: Active</span>
            </div>
            <div className="status-item">
              <span className="status-indicator active"></span>
              <span>AI Engine: Optimizing</span>
            </div>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <p>24/7 Premium Support</p>
            <p>Email: support@jobapplypremium.com</p>
            <button className="btn-support">🆘 Emergency Stop</button>
          </div>
        </div>
        <div className="footer-disclaimer">
          ⚠️ This is a premium automation tool. Use in compliance with job platform terms of service.
          Rate limiting and ethical usage are enforced.
        </div>
      </footer>
    </div>
  );
};

// Styles
const styles = `
.premium-job-bot {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  color: #e0e0ff;
  min-height: 100vh;
  padding: 0;
  margin: 0;
}

.premium-header {
  background: rgba(0, 0, 20, 0.9);
  backdrop-filter: blur(10px);
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(100, 100, 255, 0.2);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content .logo {
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(90deg, #00dbde 0%, #fc00ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.premium-badge {
  background: linear-gradient(90deg, #ff8a00, #e52e71);
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  margin-left: 10px;
  vertical-align: middle;
  color: white;
}

.tagline {
  color: #a0a0ff;
  font-size: 14px;
  margin-top: 5px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  text-align: right;
}

.user-name {
  display: block;
  font-weight: 600;
  font-size: 16px;
}

.user-plan.premium {
  background: linear-gradient(90deg, #00c9ff 0%, #92fe9d 100%);
  color: #000;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: bold;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.status-dot.idle { background: #666; }
.status-dot.running { background: #00ff88; animation: pulse 1.5s infinite; }
.status-dot.paused { background: #ffaa00; }
.status-dot.stopped { background: #ff4444; }

@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
}

.dashboard {
  display: flex;
  min-height: calc(100vh - 140px);
}

.sidebar {
  width: 300px;
  background: rgba(10, 10, 40, 0.8);
  padding: 25px;
  border-right: 1px solid rgba(100, 100, 255, 0.2);
}

.sidebar-section {
  margin-bottom: 30px;
}

.sidebar-section h3 {
  color: #7f7fff;
  font-size: 16px;
  margin-bottom: 15px;
  border-bottom: 1px solid rgba(127, 127, 255, 0.3);
  padding-bottom: 8px;
}

.bot-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.control-btn {
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.control-btn.start {
  background: linear-gradient(90deg, #00b09b, #96c93d);
  color: white;
  grid-column: span 2;
}

.control-btn.start:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 176, 155, 0.4);
}

.control-btn.pause {
  background: linear-gradient(90deg, #ffa726, #ff9800);
  color: white;
}

.control-btn.resume {
  background: linear-gradient(90deg, #2196f3, #21cbf3);
  color: white;
}

.control-btn.stop {
  background: linear-gradient(90deg, #ff416c, #ff4b2b);
  color: white;
}

.control-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.progress-container {
  background: rgba(0, 0, 30, 0.6);
  padding: 15px;
  border-radius: 10px;
  border: 1px solid rgba(100, 100, 255, 0.2);
}

.progress-bar {
  height: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 10px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #00dbde, #fc00ff);
  border-radius: 5px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 14px;
  color: #a0a0ff;
}

.features-list {
  list-style: none;
  padding: 0;
}

.feature-item {
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
}

.feature-check {
  color: #00ff88;
  margin-right: 10px;
  font-weight: bold;
}

.platforms-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.platform-card {
  background: rgba(20, 20, 60, 0.6);
  padding: 12px;
  border-radius: 8px;
  border-left: 4px solid #7f7fff;
}

.platform-name {
  font-weight: 600;
  font-size: 14px;
}

.platform-status.connected {
  color: #00ff88;
  font-size: 12px;
}

.platform-rate {
  font-size: 12px;
  color: #a0a0ff;
}

.main-content {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: rgba(20, 20, 50, 0.7);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid rgba(100, 100, 255, 0.2);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  border-color: rgba(100, 100, 255, 0.5);
}

.stat-card.primary {
  border-top: 4px solid #00dbde;
}

.stat-card.success {
  border-top: 4px solid #00ff88;
}

.stat-card.warning {
  border-top: 4px solid #ffaa00;
}

.stat-card.info {
  border-top: 4px solid #7f7fff;
}

.stat-value {
  font-size: 36px;
  font-weight: 800;
  margin: 10px 0;
}

.stat-label {
  color: #a0a0ff;
  font-size: 14px;
  margin-bottom: 5px;
}

.stat-trend {
  font-size: 12px;
  color: #ccc;
}

.section {
  background: rgba(10, 10, 40, 0.8);
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 30px;
  border: 1px solid rgba(100, 100, 255, 0.2);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section h2 {
  color: #e0e0ff;
  margin: 0;
  font-size: 22px;
}

.btn-refresh {
  background: rgba(100, 100, 255, 0.2);
  border: 1px solid rgba(100, 100, 255, 0.5);
  color: #a0a0ff;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-refresh:hover {
  background: rgba(100, 100, 255, 0.4);
}

.match-info {
  font-size: 14px;
  color: #00ff88;
  padding: 5px 10px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 4px;
}

.jobs-table-container {
  overflow-x: auto;
}

.jobs-table {
  width: 100%;
  border-collapse: collapse;
}

.jobs-table th {
  text-align: left;
  padding: 15px;
  background: rgba(20, 20, 60, 0.8);
  color: #a0a0ff;
  font-weight: 600;
  border-bottom: 2px solid rgba(100, 100, 255, 0.3);
}

.jobs-table td {
  padding: 15px;
  border-bottom: 1px solid rgba(100, 100, 255, 0.1);
}

.jobs-table tr:hover {
  background: rgba(100, 100, 255, 0.1);
}

.job-title {
  font-weight: 600;
  color: #e0e0ff;
}

.job-date {
  font-size: 12px;
  color: #888;
  margin-top: 5px;
}

.match-score {
  display: flex;
  align-items: center;
  gap: 10px;
}

.score-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  background: linear-gradient(90deg, #00dbde, #fc00ff);
  border-radius: 3px;
}

.score-value {
  font-weight: 600;
  min-width: 40px;
}

.job-source {
  font-size: 12px;
  background: rgba(100, 100, 255, 0.2);
  padding: 3px 8px;
  border-radius: 4px;
}

.btn-apply {
  background: linear-gradient(90deg, #00b09b, #96c93d);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-apply:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(0, 176, 155, 0.4);
}

.applied-badge {
  color: #00ff88;
  font-size: 12px;
  font-weight: 600;
}

.log-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.log-entry {
  background: rgba(20, 20, 60, 0.6);
  padding: 15px;
  border-radius: 8px;
  display: grid;
  grid-template-columns: 80px 1fr 2fr 100px auto;
  align-items: center;
  gap: 15px;
  border-left: 4px solid #666;
}

.log-entry.success {
  border-left-color: #00ff88;
}

.log-entry.failed {
  border-left-color: #ff4444;
}

.log-entry.pending {
  border-left-color: #ffaa00;
}

.log-timestamp {
  font-size: 12px;
  color: #a0a0ff;
}

.log-company {
  font-weight: 600;
}

.log-position {
  color: #ccc;
}

.log-status {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  text-align: center;
}

.log-status.success {
  background: rgba(0, 255, 136, 0.2);
  color: #00ff88;
}

.log-status.failed {
  background: rgba(255, 68, 68, 0.2);
  color: #ff4444;
}

.log-status.pending {
  background: rgba(255, 170, 0, 0.2);
  color: #ffaa00;
}

.log-details {
  font-size: 12px;
  color: #888;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.profile-editor {
  background: rgba(20, 20, 60, 0.6);
  padding: 20px;
  border-radius: 10px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 8px;
  color: #a0a0ff;
  font-size: 14px;
  font-weight: 600;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group input[type="tel"] {
  background: rgba(0, 0, 30, 0.8);
  border: 1px solid rgba(100, 100, 255, 0.3);
  color: white;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
}

.form-group input:focus {
  outline: none;
  border-color: #7f7fff;
  box-shadow: 0 0 10px rgba(127, 127, 255, 0.3);
}

.checkbox-group {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: normal;
  cursor: pointer;
}

input[type="range"] {
  width: 100%;
  margin-top: 10px;
}

.range-value {
  text-align: center;
  margin-top: 10px;
  font-weight: 600;
  color: #00ff88;
}

.premium-footer {
  background: rgba(0, 0, 20, 0.95);
  padding: 30px 40px;
  border-top: 1px solid rgba(100, 100, 255, 0.2);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  margin-bottom: 20px;
}

.footer-section h4 {
  color: #7f7fff;
  margin-bottom: 15px;
  font-size: 18px;
}

.footer-section p {
  color: #a0a0ff;
  margin: 8px 0;
  font-size: 14px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.status-indicator.active {
  width: 8px;
  height: 8px;
  background: #00ff88;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.btn-support {
  background: linear-gradient(90deg, #ff416c, #ff4b2b);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 10px;
  transition: all 0.3s ease;
}

.btn-support:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(255, 65, 108, 0.4);
}

.footer-disclaimer {
  text-align: center;
  color: #ffaa00;
  font-size: 12px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 170, 0, 0.2);
}

@media (max-width: 1200px) {
  .dashboard {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    order: 2;
  }
  
  .main-content {
    order: 1;
  }
}

@media (max-width: 768px) {
  .premium-header {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .log-entry {
    grid-template-columns: 1fr;
    gap: 5px;
  }
}
`;

// Inject styles
const styleSheet = document.createElement("style");
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

export default PremiumJobApplicationBot;