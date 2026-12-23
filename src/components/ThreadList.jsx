import PropTypes from 'prop-types';
import ThreadItem from './ThreadItem';

function ThreadList({ threads, onUpvote, onDownvote }) {
  return (
    <div className="threads-list">
      {threads.map((thread) => (
        <ThreadItem key={thread.id} {...thread} onUpvote={onUpvote} onDownvote={onDownvote} />
      ))}
    </div>

  );
}

ThreadList.propTypes = {
  threads: PropTypes.arrayOf(PropTypes.object).isRequired,
  onUpvote: PropTypes.func.isRequired,
  onDownvote: PropTypes.func.isRequired,
};

export default ThreadList;