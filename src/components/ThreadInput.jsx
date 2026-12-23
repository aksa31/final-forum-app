import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function ThreadInput({ onCreate, }) {
  const [title, onTitleChange] = useInput('');
  const [body, onBodyChange] = useInput('');
  const [category, onCategoryChange] = useInput('');
  return (
    <div className="thread-input">
      <input type="text" value={title} onChange={onTitleChange} placeholder="Title" />
      <input type="text" value={category} onChange={onCategoryChange} placeholder="Category" />
      <textarea type="text" value={body} onChange={onBodyChange} placeholder="What are you thinking?" />
      <button type="button" onClick={() => onCreate({ title, body, category })}>Post</button>
    </div>
  );
}

ThreadInput.propTypes = {
  onCreate: PropTypes.func.isRequired,
};

export default ThreadInput;