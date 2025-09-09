import React, { useState } from 'react';
import './AuthForm.css';

const AuthForm = ({ onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const toggleForm = () => {
        setIsLogin(!isLogin);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        
        if (isLogin) {
            if (email && password) {
                alert('Login successful');
                onClose(); // إغلاق النموذج بعد تسجيل الدخول
            } else {
                alert('Please enter your email and password');
            }
        } else {
            if (password !== confirmPassword) {
                alert('Passwords do not match');
            } else if (email && password) {
                alert('Account created successfully');
                onClose(); // إغلاق النموذج بعد إنشاء الحساب
            } else {
                alert('Please fill in all the required fields');
            }
        }
    };

    return (
        <div className="auth-container">
            <button onClick={onClose}>Close</button> {/* زر لإغلاق النموذج */}
            {isLogin ? (
                <div className="form-container">
                    <h2>Login</h2>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button type="submit">Login</button>
                        <p>
                            Don't have an account?{' '}
                            <a href="javascript:void(0);" onClick={toggleForm}>
                                Create an account
                            </a>
                        </p>
                    </form>
                </div>
            ) : (
                <div className="form-container">
                    <h2>Create a New Account</h2>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <label htmlFor="confirm-password">Confirm Password</label>
                        <input
                            type="password"
                            id="confirm-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button type="submit">Create Account</button>
                        <p>
                            Already have an account?{' '}
                            <a href="javascript:void(0);" onClick={toggleForm}>
                                Login
                            </a>
                        </p>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AuthForm;

