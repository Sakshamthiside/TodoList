import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export function AdminLogin() {
  const [adminMail, setadminMail] = useState('');
  const [adminPass, setadminPass] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if ((adminMail === 'admin@capitalvia.in') && (adminPass === 'admin@123')) {
      setTimeout(() => navigate('/todoList'), 2000);
      setadminMail('');
      setadminPass('');
    }
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <div style={styles.heading}>
          <h1>ADMIN LOGIN</h1>
        </div>

        <div style={styles.credentials}>
          <input
            type="email"
            placeholder="Enter Email..."
            value={adminMail}
            onChange={(e) => setadminMail(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Enter Password..."
            value={adminPass}
            onChange={(e) => setadminPass(e.target.value)}
            style={styles.input}
          />
          <p style={{ fontSize: '14px', marginLeft: '10px', color: '#555', display:'flex', marginTop:'-10px', marginBottom:'-10px' }}>
            {adminPass}
          </p>
          <button style={styles.button} onClick={handleLogin}>Login</button>
        </div>

        <div style={styles.switchPage}>
          <Link to='/login' style={styles.link}>User Login</Link>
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
    textDecoration: 'none',
  },
  switchPage: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
  link: {
    color: '#1e90ff',
    textDecoration: 'none',
    cursor: 'pointer',
    fontWeight: '500',
  },
};
