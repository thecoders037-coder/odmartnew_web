/* src/app/register/page.js */
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './register.module.css';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log('Registering user:', formData);
    alert('Account created successfully! Please Login.');
    // In a real app, redirect to login page here
  };

  return (
    <main>
      <Header />
      
      <div className={styles.container}>
        <div className={styles.registerCard}>
          
          <div className={styles.header}>
            <h2>Create Account 🚀</h2>
            <p>Join Odmart for exclusive deals and faster checkout.</p>
          </div>

          <form onSubmit={handleRegister} className={styles.form}>
            
            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input 
                type="text" 
                name="name"
                placeholder="John Doe" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input 
                type="email" 
                name="email"
                placeholder="example@gmail.com" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Password</label>
                <input 
                  type="password" 
                  name="password"
                  placeholder="******" 
                  value={formData.password}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Confirm Password</label>
                <input 
                  type="password" 
                  name="confirmPassword"
                  placeholder="******" 
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className={styles.terms}>
              <input type="checkbox" required />
              <span>I agree to the <a href="#">Terms of Service</a> & <a href="#">Privacy Policy</a>.</span>
            </div>

            <button type="submit" className={styles.registerBtn}>Create Account</button>
          </form>

          <div className={styles.divider}>
            <span>OR SIGN UP WITH</span>
          </div>

          <div className={styles.socialButtons}>
            <button className={styles.googleBtn}>Google</button>
            <button className={styles.fbBtn}>Facebook</button>
          </div>

          <div className={styles.footer}>
            <p>Already have an account? <Link href="/login">Login</Link></p>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}