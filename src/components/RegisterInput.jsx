import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function RegisterInput({ onRegister }) {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  return (
    <>
      <form className="register-input">
        <input type="text" value={name} onChange={onNameChange} placeholder="Username" />
        <input type="email" value={email} onChange={onEmailChange} placeholder="Email" />
        <input type="password" value={password} onChange={onPasswordChange} placeholder="Password" />
        <button type="button" onClick={() => onRegister({ name, email, password })}>Register</button>
      </form>
    </>
  );
};

RegisterInput.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default RegisterInput;