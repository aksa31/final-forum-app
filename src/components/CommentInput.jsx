import { useState } from 'react';
import PropTypes from 'prop-types';
import Form from './styled/Form';
import Input from './styled/Input';
import Button from './styled/Button';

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
      <Form onSubmit={onSubmit}>
        <Input
          as="textarea"
          placeholder="Write your comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <Button type="submit">Send</Button>
      </Form>
    </div>
  );
}

CommentInput.propTypes = {
  /** Callback function when a new comment is submitted */
  onCreateComment: PropTypes.func.isRequired,
};

export default CommentInput;
