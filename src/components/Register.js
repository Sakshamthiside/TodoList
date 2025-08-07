import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [inputFName, setInputFName] = useState('');
  const [inputLName, setInputLName] = useState('');
  const [inputMail, setInputMail] = useState('');
  const [inputPass, setInputPass] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleAdLogin = () => {
    setTimeout(() => navigate('/AdminLogin'), 2000);
  }
  

  const handleRegister = () => {

    if (!inputFName.trim() || !inputLName.trim() || !inputMail.trim() || !inputPass.trim()) {
      setMessage('All fields are required!');
      return;
    }

    const fetchUsers = JSON.parse(localStorage.getItem('users')) || [];

    const checkUser = fetchUsers.find(user => user.email === inputMail);

    if (checkUser) {
      setMessage('User Already Exists');
    } else {
      const newUser = {
        firstName: inputFName,
        lastName: inputLName,
        email: inputMail,
        password: inputPass,
      };

      fetchUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(fetchUsers));
      setMessage('Registration Successful!');

      setTimeout(() => {
        navigate('/login');
      }, 2000);

      setInputFName('');
      setInputLName('');
      setInputMail('');
      setInputPass('');
    }
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <div style={styles.heading}>
          <h1>USER REGISTRATION</h1>
        </div>
        <div style={styles.switchPage}>
          <Link to="/adminLogin" style={styles.link} onClick={handleAdLogin}>Admin Login</Link>
        </div>

        <div style={styles.credentials}>
          <input
            type="text"
            placeholder="Enter First Name..."
            value={inputFName}
            onChange={(e) => setInputFName(e.target.value)}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Enter Last Name..."
            value={inputLName}
            onChange={(e) => setInputLName(e.target.value)}
            style={styles.input}
          />
          <input
            type="email"
            placeholder="Enter Email..."
            value={inputMail}
            onChange={(e) => setInputMail(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Enter Password..."
            value={inputPass}
            onChange={(e) => setInputPass(e.target.value)}
            style={styles.input}
          />
          <p style={{ fontSize: '14px', marginLeft: '10px', color: '#555', display:'flex', marginTop:'-10px' }}>{inputPass}</p>
          <button onClick={handleRegister} style={styles.button}>Register</button>
        </div>

        {message && (
          <p style={{ textAlign: 'center', color: message.includes('Already' && 'required') ? 'red' : 'green' }}>
            {message}
          </p>
        )}

        <div style={styles.switchPage}>
          <p style={{ margin: 0 }}>Already a user?</p>
          <Link to="/login" style={styles.link}>User Login</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    margin: 0,
    padding: 0,
    fontFamily: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`,
    background: 'linear-gradient(135deg, #1e3c72, #2a5298)',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '40px 30px',
    borderRadius: '16px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
    width: '100%',
    maxWidth: '400px',
  },
  heading: {
    textAlign: 'center',
    color: '#1e3c72',
    marginBottom: '25px',
  },
  switchPage: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    color: '#444',
    margin: '10px 0',
  },
  link: {
    color: '#1e90ff',
    textDecoration: 'none',
    cursor: 'pointer',
    fontWeight: '500',
  },
  credentials: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '15px',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '15px',
    transition: 'border 0.3s ease',
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    backgroundColor: '#1e3c72',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
};
