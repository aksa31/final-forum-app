import { Link } from 'react-router-dom';
import LoginInput from '../components/LoginInput';
import { MdForum } from 'react-icons/md';
import { useDispatch } from 'react-redux';
import { asyncSetAuthUser } from '../states/authUser/action';

function LoginPage() {
  const dispatch = useDispatch();
  const onLogin = async ({ email, password }) => {
    dispatch(asyncSetAuthUser({ email, password }));
  };

  return (
    <section className="login-page">
      <header className="login-page__hero">
        <MdForum />
      </header>
      <article className="login-page__main">
        <h2>Final Forum App</h2>
        <LoginInput onLogin={onLogin} />
        <p>
          Don&apos;t have an account?
          {' '}
          <Link to="/register">Register</Link>
        </p>
      </article>
    </section>
  );
}

export default LoginPage;