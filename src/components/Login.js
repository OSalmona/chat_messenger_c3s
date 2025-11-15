import React, { useState } from 'react';
import generateRandomUser from '../utils/generateRandomUser';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');
    const [users, setUsers] = useState(generateRandomUser());

    const handleSubmit = (e) => {
        e.preventDefault();
        const lowerInput = username.toLowerCase();

        const matchedIndex = users.findIndex(
            (user) => user.name.toLowerCase() === lowerInput
        );

        if (matchedIndex !== -1) {
            const matchedUser = users[matchedIndex];

            const updatedUsers = [...users];
            updatedUsers.splice(matchedIndex, 1); // remove matched user
            setUsers(updatedUsers);

            setError('');
            onLogin({ loggedUser: matchedUser, updatedUsers }); // return both
        } else {
            setError('Username not correct');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card p-4 shadow-sm">
                        <h3 className="text-center mb-4">Login</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="username" className="form-label">Username</label>
                                <input
                                    type="text"
                                    id="username"
                                    className={`form-control ${error ? 'is-invalid' : ''}`}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                                {error && <div className="invalid-feedback">{error}</div>}
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Login</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;