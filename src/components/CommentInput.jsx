import { useState } from 'react';
import PropTypes from 'prop-types';

function CommentInput({ onCreateComment }) {
  const [content, setContent] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onCreateComment(content);
    setContent('');
  };

  return (
    <div className="thread-detail__comment-input">
      <h3>Add Comment</h3>
      <form onSubmit={onSubmit}>
        <textarea
          placeholder="Write your comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

CommentInput.propTypes = {
  onCreateComment: PropTypes.func.isRequired,
};

export default CommentInput;
