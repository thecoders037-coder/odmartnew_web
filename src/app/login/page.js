/* src/app/login/page.js */
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './login.module.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Logic to send data to backend would go here
    console.log('Logging in with:', email, password);
    alert('Login successful! (Demo Mode)');
    // In a real app, you would redirect using router.push('/my-account')
  };

  return (
    <main>
      <Header />
      
      <div className={styles.container}>
        <div className={styles.loginCard}>
          
          <div className={styles.header}>
            <h2>Welcome Back! 👋</h2>
            <p>Please login to your account to continue.</p>
          </div>

          <form onSubmit={handleLogin} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            <div className={styles.actions}>
              <label className={styles.remember}>
                <input type="checkbox" /> Remember Me
              </label>
              <a href="#" className={styles.forgot}>Forgot Password?</a>
            </div>

            <button type="submit" className={styles.loginBtn}>Login</button>
          </form>

          <div className={styles.divider}>
            <span>OR LOGIN WITH</span>
          </div>

          <div className={styles.socialButtons}>
            <button className={styles.googleBtn}>
              <img src="https://placehold.co/20x20/png?text=G" alt="Google" /> 
              Google
            </button>
            <button className={styles.fbBtn}>
              <img src="https://placehold.co/20x20/png?text=F" alt="Facebook" /> 
              Facebook
            </button>
          </div>

          <div className={styles.footer}>
            <p>Don't have an account? <Link href="/register">Sign Up</Link></p>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}