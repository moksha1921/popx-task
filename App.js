import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';

const COLORS = {
  purple: '#6C3BFF',
  lightPurple: '#EBE4FF',
  textMain: '#1D1D1D',
  textSecondary: '#6E6E6E',
  border: '#CBCBCB',
  bgGray: '#F7F8FA'
};


export default function App() {
  
  const [users, setUsers] = useState([]);

  return (
    <Router>
      <div style={{ backgroundColor: '#e0e0e0', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif' }}>
        <div style={{ width: '375px', height: '750px', backgroundColor: 'white', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', overflowY: 'auto', borderRadius: '20px' }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage users={users} />} />
            <Route path="/signup" element={<SignupPage setUsers={setUsers} users={users} />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}


const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: '40px 20px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'flex-end', boxSizing: 'border-box' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px', color: COLORS.textMain }}>Welcome to PopX</h1>
      <p style={{ color: COLORS.textSecondary, marginBottom: '30px', fontSize: '16px' }}> I am a passionate and motivated web developer with a strong interest in building modern, responsive applications.</p>
      <button onClick={() => navigate('/signup')} style={{ backgroundColor: COLORS.purple, color: 'white', border: 'none', padding: '15px', borderRadius: '8px', fontWeight: '600', marginBottom: '10px', cursor: 'pointer' }}>Create Account</button>
      <button onClick={() => navigate('/login')} style={{ backgroundColor: COLORS.lightPurple, color: COLORS.textMain, border: 'none', padding: '15px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Already Registered? Login</button>
    </div>
  );
};


const LoginPage = ({ users }) => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    
    const user = users.find(u => u.email === loginData.email && u.password === loginData.password);
    
    if (user) {
      navigate('/profile', { state: user });
    } else {
      alert("Invalid credentials! Please register first or check your email/password.");
    }
  };

  return (
    <div style={{ padding: '30px 20px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>Signin to your PopX account</h2>
      <p style={{ color: COLORS.textSecondary, marginBottom: '40px' }}>Enter your details to login.</p>
      <form onSubmit={handleLogin}>
        <div style={{ position: 'relative', marginBottom: '25px' }}>
          <label style={{ position: 'absolute', top: '-10px', left: '12px', background: 'white', padding: '0 5px', fontSize: '13px', color: COLORS.purple, zIndex: 1 }}>Email Address</label>
          <input type="email" required style={{ width: '100%', padding: '15px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, boxSizing: 'border-box' }} onChange={(e) => setLoginData({...loginData, email: e.target.value})} />
        </div>
        <div style={{ position: 'relative', marginBottom: '40px' }}>
          <label style={{ position: 'absolute', top: '-10px', left: '12px', background: 'white', padding: '0 5px', fontSize: '13px', color: COLORS.purple, zIndex: 1 }}>Password</label>
          <input type="password" required style={{ width: '100%', padding: '15px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, boxSizing: 'border-box' }} onChange={(e) => setLoginData({...loginData, password: e.target.value})} />
        </div>
        <button type="submit" style={{ width: '100%', backgroundColor: COLORS.purple, color: 'white', border: 'none', padding: '15px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Login</button>
      </form>
    </div>
  );
};

const SignupPage = ({ setUsers, users }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', phone: '', email: '', password: '', company: '', isAgency: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.isAgency) return alert("Please select if you are an agency");
    setUsers([...users, formData]); 
    navigate('/profile', { state: formData });
  };

  return (
    <div style={{ padding: '30px 20px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '40px' }}>Create your PopX account</h2>
      <form onSubmit={handleSubmit}>
        {['fullName', 'phone', 'email', 'password', 'company'].map((field) => (
          <div key={field} style={{ position: 'relative', marginBottom: '25px' }}>
            <label style={{ position: 'absolute', top: '-10px', left: '12px', background: 'white', padding: '0 5px', fontSize: '13px', color: COLORS.purple, zIndex: 1 }}>
              {field === 'fullName' ? 'Full Name' : field.charAt(0).toUpperCase() + field.slice(1)} {field !== 'company' && <span style={{color:'red'}}>*</span>}
            </label>
            <input name={field} type={field === 'password' ? 'password' : 'text'} style={{ width: '100%', padding: '15px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, boxSizing: 'border-box' }} onChange={(e) => setFormData({...formData, [e.target.name]: e.target.value})} required={field !== 'company'} />
          </div>
        ))}
        <div style={{ marginBottom: '40px' }}>
          <p style={{ fontWeight: '600', fontSize: '14px', marginBottom: '10px' }}>Are you an Agency?<span style={{color:'red'}}>*</span></p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <label><input type="radio" name="isAgency" value="Yes" onChange={(e) => setFormData({...formData, isAgency: e.target.value})} style={{accentColor: COLORS.purple}} /> Yes</label>
            <label><input type="radio" name="isAgency" value="No" onChange={(e) => setFormData({...formData, isAgency: e.target.value})} style={{accentColor: COLORS.purple}} /> No</label>
          </div>
        </div>
        <button type="submit" style={{ width: '100%', backgroundColor: COLORS.purple, color: 'white', border: 'none', padding: '15px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Create Account</button>
      </form>
    </div>
  );
};


const ProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(location.state || null);
  const [isEditing, setIsEditing] = useState(false);

  if (!user) return <Navigate to="/" />; 

  return (
    <div style={{ backgroundColor: COLORS.bgGray, minHeight: '100%', boxSizing: 'border-box' }}>
      <div style={{ backgroundColor: 'white', padding: '30px 20px', borderBottom: '1px dashed #DDD' }}>
        <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Account Settings</p>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#D1D1D1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: 'white', position: 'relative' }}>
            {user.fullName.charAt(0).toUpperCase()}
            <div style={{ position: 'absolute', bottom: '5px', right: '5px', width: '15px', height: '15px', backgroundColor: '#4CAF50', borderRadius: '50%', border: '2px solid white' }}></div>
          </div>
          <div>
            {isEditing ? (
              <input style={{ border: `1px solid ${COLORS.purple}`, padding: '5px', borderRadius: '4px' }} value={user.fullName} onChange={(e) => setUser({...user, fullName: e.target.value})} />
            ) : (
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>{user.fullName}</h3>
            )}
            <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '14px' }}>{user.email}</p>
          </div>
        </div>
        <p style={{ marginTop: '20px', fontSize: '14px', color: COLORS.textMain, lineHeight: '1.6' }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>
      <div style={{ padding: '20px' }}>
        <button onClick={() => setIsEditing(!isEditing)} style={{ width: '100%', padding: '12px', border: `1px solid ${COLORS.purple}`, borderRadius: '8px', backgroundColor: isEditing ? COLORS.purple : 'transparent', color: isEditing ? 'white' : COLORS.purple, fontWeight: 'bold', marginBottom: '10px', cursor: 'pointer' }}>{isEditing ? 'Save Changes' : 'Edit Profile'}</button>
        <button onClick={() => navigate('/')} style={{ width: '100%', padding: '12px', border: '1px solid #FF4D4D', borderRadius: '8px', backgroundColor: 'transparent', color: '#FF4D4D', fontWeight: 'bold', cursor: 'pointer' }}>Logout</button>
      </div>
    </div>
  );
};