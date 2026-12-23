import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function LoginInput({ onLogin }) {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  return (
    <>
      <form className="login-input">
        <input type="text" value={email} onChange={onEmailChange} placeholder="email" />
        <input type="password" value={password} onChange={onPasswordChange} placeholder="Password" />
        <button type="button" onClick={() => onLogin({ email, password })}>Login</button>
      </form>
    </>
  );
};

LoginInput.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default LoginInput;