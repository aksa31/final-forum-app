import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import Form from './styled/Form';
import Input from './styled/Input';
import Button from './styled/Button';

function RegisterInput({ onRegister }) {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  return (
    <Form className="register-input">
      <Input type="text" value={name} onChange={onNameChange} placeholder="Username" />
      <Input type="email" value={email} onChange={onEmailChange} placeholder="Email" />
      <Input type="password" value={password} onChange={onPasswordChange} placeholder="Password" />
      <Button type="button" onClick={() => onRegister({ name, email, password })}>Register</Button>
    </Form>
  );
};

RegisterInput.propTypes = {
  /** Callback function when the register button is clicked */
  onRegister: PropTypes.func.isRequired,
};

export default RegisterInput;