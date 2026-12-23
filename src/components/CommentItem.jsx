import PropTypes from 'prop-types';
import { FaThumbsDown, FaThumbsUp } from 'react-icons/fa';
import { postedAt } from '../utils';

function CommentItem({
  id,
  content,
  createdAt,
  owner,
  authUser,
  upVotesBy = [],
  downVotesBy = [],
  onUpvote,
  onDownvote,
}) {
  const isCommentLike = upVotesBy.includes(authUser);
  const isCommentDislike = downVotesBy.includes(authUser);

  return (
    <div className="comment-item">
      <header className="comment-item__header">
        <div className="thread-item__user-info">
          <img
            src={owner?.avatar}
            alt={owner?.name}
            className="thread-item__user-photo"
          />
          <p className="thread-item__user-name">{owner?.name}</p>
          <p className="thread-item__user-created-at">{postedAt(createdAt)}</p>
        </div>
      </header>
      <p className="comment-item__content">{content}</p>
      <div className="thread-item__actions">
        <div className="talk-item__up-vote">
          <p>
            <button
              type="button"
              aria-label="like comment"
              onClick={() => onUpvote(id)}
            >
              {isCommentLike ? <FaThumbsUp style={{ color: 'red' }} /> : <FaThumbsUp />}
            </button>
            {' '}
            {upVotesBy.length}
          </p>
        </div>
        <div className="talk-item__down-vote">
          <p>
            <button
              type="button"
              aria-label="dislike comment"
              onClick={() => onDownvote(id)}
            >
              {isCommentDislike ? <FaThumbsDown style={{ color: 'red' }} /> : <FaThumbsDown />}
            </button>
            {' '}
            {downVotesBy.length}
          </p>
        </div>
      </div>
    </div>
  );
}

CommentItem.propTypes = {
  id: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    avatar: PropTypes.string,
  }).isRequired,
  authUser: PropTypes.string,
  upVotesBy: PropTypes.arrayOf(PropTypes.string),
  downVotesBy: PropTypes.arrayOf(PropTypes.string),
  onUpvote: PropTypes.func.isRequired,
  onDownvote: PropTypes.func.isRequired,
};

export default CommentItem;
