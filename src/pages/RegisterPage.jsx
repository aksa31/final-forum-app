import { Link, useNavigate } from 'react-router-dom';
import RegisterInput from '../components/RegisterInput';
import { MdForum } from 'react-icons/md';
import { useDispatch } from 'react-redux';
import { asyncRegisterUser } from '../states/users/action';


function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onRegister = async ({ name, email, password }) => {
    const success = await dispatch(asyncRegisterUser({ name, email, password }));
    if (success) {
      navigate('/');
    }
  };

  return (
    <section className="register-page">
      <header className="register-page__hero">
        <MdForum />
      </header>
      <article className="register-page__main">
        <h2>Create your account

        </h2>
        <RegisterInput onRegister={onRegister} />
        <p>
                    Already have an account?
          {' '}
          <Link to="/">Login</Link>
        </p>
      </article>
    </section>
  );
}

export default RegisterPage;