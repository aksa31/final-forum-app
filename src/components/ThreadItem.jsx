import PropTypes from 'prop-types';
import { FaComment, FaThumbsDown, FaThumbsUp } from 'react-icons/fa';
import { postedAt } from '../utils';
import { useNavigate } from 'react-router-dom';

function ThreadItem({
  id, title, body, category, createdAt, user, authUser, upVotesBy, onUpvote, downVotesBy, onDownvote, totalComments
}) {
  const navigate = useNavigate();
  const isThreadLike = upVotesBy.includes(authUser);
  const isThreadDislike = downVotesBy.includes(authUser);

  const onUpVoteClick = (event) => {
    event.stopPropagation();
    onUpvote(id);
  };

  const onDownVoteClick = (event) => {
    event.stopPropagation();
    onDownvote(id);
  };

  function stripHtml(html) {
    const doc = new DOMParser().parseFromString(html || '', 'text/html');
    return doc.body.textContent || '';
  }

  function upperCase(text) {
    return (text || '').toUpperCase();
  }

  return (
    <section className="thread-item" role="button" tabIndex={0} onClick={() => navigate(`/threads/${id}`)} onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/threads/${id}`); }}>
      <div className="thread-item__user-photo">
        <img src={user?.avatar} alt="profile" />

      </div>
      <div className="thread-item__detail">
        <header>
          <div className="thread-item__user-info">
            <p className="thread-item__user-name">
              {user?.name || 'Aksanardian'}
            </p>
            <p className="thread-item__user-id">
              {user?.email || 'Aksanardian'}
            </p>
            <p className="thread-item__user-created-at">
              {postedAt(createdAt)}
            </p>
            <p className="thread-item__category">
              {upperCase(category) || '#Percakapan'}
            </p>
          </div>
        </header>
        <article>
          <h2 className="thread-item__title">
            {title || 'judul'}
          </h2>

          <p className="thread-item__text">
            {stripHtml(body)}
          </p>
        </article>
        <div className="thread-item__actions">
          {
            upVotesBy && (
              <div className="talk-item__up-vote">
                <p>
                  <button type="button" aria-label="like" onClick={onUpVoteClick}>
                    {isThreadLike ? <FaThumbsUp style={{ color: 'red' }} /> : <FaThumbsUp style={{ color: 'white' }} />}
                  </button>
                  {' '}
                  {upVotesBy.length}
                </p>
              </div>
            )
          }
          {
            downVotesBy && (
              <div className="talk-item__down-vote">
                <p>
                  <button type="button" aria-label="dislike" onClick={onDownVoteClick}>
                    {isThreadDislike ? <FaThumbsDown style={{ color: 'red' }} /> : <FaThumbsDown style={{ color: 'white' }}/>}
                  </button>
                  {' '}
                  {downVotesBy.length}
                </p>
              </div>
            )
          }
          {
            totalComments && (
              <div className="talk-item__down-vote">
                <p >
                  <button type="button" aria-label="dislike" onClick={onDownVoteClick}>
                    <FaComment style={{ fill: 'white' }}/>
                  </button>
                  {' '}
                  {totalComments}
                </p>
              </div>
            )
          }

        </div>
      </div>
    </section>
  );
}

ThreadItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string,
  createdAt: PropTypes.string.isRequired,
  user: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    avatar: PropTypes.string,
    email: PropTypes.string,
  }),
  totalComments: PropTypes.number,
  authUser: PropTypes.string.isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  onUpvote: PropTypes.func.isRequired,
  onDownvote: PropTypes.func.isRequired,
};

export default ThreadItem;