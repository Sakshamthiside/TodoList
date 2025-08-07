import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const [regMail, setRegMail] = useState('');
  const [regPass, setRegPass] = useState('');
  const navigate = useNavigate();

  const handleAdLogin = () => {
    setTimeout(() => navigate('/AdminLogin'), 2000);
  }

  const handleLogin = () => {
    const getUsers = JSON.parse(localStorage.getItem('users'));

    const matchUser = getUsers.find(user => user.email === regMail && user.password === regPass);

    if (matchUser) {
      setTimeout(() => navigate('/userTodoList'), 2000);
    } else {
      alert('Invalid Credentials');
    }
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <div style={styles.heading}>
          <h1>USER LOGIN</h1>
        </div>

        <div style={styles.credentials}>
          <input
            type="email"
            placeholder="Enter Email..."
            value={regMail}
            onChange={(e) => setRegMail(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Enter Password..."
            value={regPass}
            onChange={(e) => setRegPass(e.target.value)}
            style={styles.input}
          />
          <p style={{ fontSize: '14px', marginLeft: '10px', color: '#555', display:'flex', marginTop:'-10px', marginBottom:'-10px' }}>
            {regPass}
          </p>
          <button style={styles.button} onClick={handleLogin}>Login</button>
        </div>

        <div style={styles.switchPage}>
          <button style={styles.button} onClick={handleAdLogin}>Admin Login</button>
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
    marginTop: '10px',
  },
  switchPage: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
};
