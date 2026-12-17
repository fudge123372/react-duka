import { useState } from "react";

function Login() {

    // Store the email entered by the user
    const [email, setEmail] = useState("");

    // Store the password entered by the user
    const [password, setPassword] = useState("");

    return (
        <div>
            <h2>Login</h2>
            <form>
                <div>
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit">
                    Login
                </button>
            </form>
        </div>
    );
}
export default Login;