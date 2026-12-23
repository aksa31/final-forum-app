import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function Navigation({ authUser, signOut }) {
  return (
    <nav className="navigation">
      <div className="navigation__links">
        <Link to="/">Threads</Link>
        <Link to="/leaderboards">Leaderboards</Link>
      </div>
      <div className="navigation__user">
        <img src={authUser?.avatar} alt={authUser?.name} title={authUser?.name} />
        <span>{authUser?.name}</span>
        <button type="button" onClick={signOut}>Sign Out</button>
      </div>
    </nav>
  );
}

Navigation.propTypes = {
  authUser: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    avatar: PropTypes.string,
  }).isRequired,
  signOut: PropTypes.func.isRequired,
};

export default Navigation;
