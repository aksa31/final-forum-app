import PropTypes from 'prop-types';
import CommentItem from './CommentItem';

function CommentList({ comments, authUser, onUpvote, onDownvote }) {
  return (
    <div className="thread-detail__comments">
      <h3>Comments ({comments.length})</h3>
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          {...comment}
          authUser={authUser}
          onUpvote={onUpvote}
          onDownvote={onDownvote}
        />
      ))}
    </div>
  );
}

CommentList.propTypes = {
  comments: PropTypes.arrayOf(PropTypes.object).isRequired,
  authUser: PropTypes.string,
  onUpvote: PropTypes.func.isRequired,
  onDownvote: PropTypes.func.isRequired,
};

export default CommentList;
