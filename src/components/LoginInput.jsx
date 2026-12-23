import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import Form from './styled/Form';
import Input from './styled/Input';
import Button from './styled/Button';

function LoginInput({ onLogin }) {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  return (
    <Form className="login-input" onSubmit={handleSubmit((data) => onLogin(data))}>
      <Input type="text" placeholder="email" {...register('email')} />
      <Input type="password" placeholder="Password" {...register('password')} />
      <Button type="submit">Login</Button>
    </Form>
  );
}

LoginInput.propTypes = {
  /** Callback function when the login form is submitted */
  onLogin: PropTypes.func.isRequired,
};

export default LoginInput;