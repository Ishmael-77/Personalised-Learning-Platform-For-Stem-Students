import React, { useEffect, useState } from 'react';
import './Userprofile.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faGraduationCap, faChartBar } from '@fortawesome/free-solid-svg-icons';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip,
} from 'recharts';
import { auth, db } from './firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '' });

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          const docRef = doc(db, 'users', user.uid);
          const snapshot = await getDoc(docRef);
          if (snapshot.exists()) {
            const data = snapshot.data();
            setProfile(data);
            setFormData({
              username: data.username || '',
              email: data.email || ''
            });
          } else {
            console.warn('User document not found.');
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, 'users', user.uid);
      await updateDoc(docRef, {
        username: formData.username,
        email: formData.email
      });

      setProfile((prev) => ({
        ...prev,
        username: formData.username,
        email: formData.email
      }));

      setEditing(false);
    } catch (error) {
      console.error('Error saving changes:', error);
    }
  };

  if (loading) return <div>Loading profile...</div>;
  if (!profile) return <div>No profile data found.</div>;

  const preferences = profile.preferences || {};
  const skills = profile.skills || {};
  const chartData = Object.entries(profile.rawScores || {}).map(([key, value]) => ({
    trait: key.replace(/_/g, " "),
    score: value,
  }));

  return (
    <div className="user-profile">
      <div className="header">
        <div className="avatar">
          <img src="avatar.svg" alt="User avatar" />
        </div>
        <div className="user-info">
          <div className="input-icon">
            <FontAwesomeIcon icon={faUser} />
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              readOnly={!editing}
            />
          </div>
          <div className="input-icon">
            <FontAwesomeIcon icon={faEnvelope} />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              readOnly={!editing}
            />
          </div>
        </div>
        <button className="edit-btn" onClick={() => (editing ? handleSave() : setEditing(true))}>
          {editing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="profile-sections">
        <div className="left-section">
          <h3><FontAwesomeIcon icon={faGraduationCap} /> Learning Preferences</h3>
          <div className="input-group">
            <label>Learning Style</label>
            <input type="text" value={preferences.learningStyle || "Not available"} readOnly />
          </div>
          <div className="input-group">
            <label>Learning Goals</label>
            <input type="text" value={preferences.learningGoals || "Not set"} readOnly />
          </div>
          <div className="input-group">
            <label>Topics of Interest</label>
            <div className="tags">
              {(preferences.topics || []).length > 0 ? (
                preferences.topics.map((topic, index) => (
                  <span key={index}>{topic}</span>
                ))
              ) : (
                <span>No topics available</span>
              )}
            </div>
          </div>
          <div className="requiz-container">
            <button className="requiz-btn" onClick={() => window.location.href = "/dashboard"}>
              🎯 Re-take Quiz to Refresh Profile
            </button>
          </div>
        </div>

        <div className="right-section">
          <h3><FontAwesomeIcon icon={faChartBar} /> Skills Assessment</h3>
          <div className="input-group">
            <label>Strengths</label>
            <ul>{(skills.strengths || []).length > 0 ? skills.strengths.map((s, i) => <li key={i}>{s}</li>) : <li>No data</li>}</ul>
          </div>
          <div className="input-group">
            <label>Weaknesses</label>
            <ul>{(skills.weaknesses || []).length > 0 ? skills.weaknesses.map((w, i) => <li key={i}>{w}</li>) : <li>No data</li>}</ul>
          </div>
          <div className="input-group">
            <label>Recommended Courses</label>
            <ul>{(skills.recommendedCourses || []).length > 0 ? skills.recommendedCourses.map((c, i) => <li key={i}>{c}</li>) : <li>No recommendations</li>}</ul>
          </div>

          {chartData.length > 0 && (
            <div className="radar-chart-container">
              <h4>📊 Trait Score Overview</h4>
              <RadarChart
                outerRadius={90}
                width={320}
                height={250}
                data={chartData}
              >
                <PolarGrid stroke="#ccc" />
                <PolarAngleAxis dataKey="trait" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 5]} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#007bff"
                  fill="#007bff"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
