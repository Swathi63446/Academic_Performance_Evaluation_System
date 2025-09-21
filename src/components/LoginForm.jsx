import { useState } from 'react';

function LoginForm({ onLogin }) {
  const [rollNumber, setRollNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(rollNumber);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Roll Number:
        <input
          type="text"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          required
        />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;