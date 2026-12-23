import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { asyncReceiveLeaderboards } from '../states/leaderboards/action';

function LeaderboardPage() {
  const dispatch = useDispatch();
  const { leaderboards = [] } = useSelector((states) => states);

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  return (
    <section className="leaderboard-page">
      <h2>Leaderboards active users</h2>
      <div className="leaderboard-list">
        <div className="leaderboard-item leaderboard-item--header">
          <span>Users</span>
          <span>Score</span>
        </div>
        {leaderboards.map(({ user, score }) => (
          <div key={user.id} className="leaderboard-item">
            <div className="leaderboard-item__user">
              <img src={user.avatar} alt={user.name} />
              <span>{user.name}</span>
            </div>
            <span className="leaderboard-item__score">{score}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LeaderboardPage;
