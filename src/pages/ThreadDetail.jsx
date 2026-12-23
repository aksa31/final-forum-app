import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  asyncCreateComment,
  asyncReceiveThreadDetail,
  asyncToggleVoteComment,
} from '../states/threadDetail/action';
import { postedAt } from '../utils';
import CommentInput from '../components/CommentInput';
import CommentList from '../components/CommentList';

function ThreadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { threadDetail = null, authUser } = useSelector((states) => states);

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));
  }, [id, dispatch]);

  const onCreateComment = (content) => {
    dispatch(asyncCreateComment({ threadId: id, content }));
  };

  const onUpvoteComment = (commentId) => {
    dispatch(asyncToggleVoteComment({ threadId: id, commentId, voteType: 'up' }));
  };

  const onDownvoteComment = (commentId) => {
    dispatch(asyncToggleVoteComment({ threadId: id, commentId, voteType: 'down' }));
  };

  if (!threadDetail) {
    return null;
  }

  return (
    <section className="thread-detail">
      <button type="button" className="thread-detail__back" onClick={() => navigate('/')}>
        &larr; back
      </button>

      <header className="thread-detail__header">
        <div className="thread-item__user-info">
          <img
            src={threadDetail.owner?.avatar}
            alt={threadDetail.owner?.name}
            className="thread-item__user-photo"
          />
          <p className="thread-item__user-name">{threadDetail.owner?.name}</p>
          <p className="thread-item__user-created-at">{postedAt(threadDetail.createdAt)}</p>
          <p className="thread-item__category">
            {(threadDetail.category || '#Category').toUpperCase()}
          </p>
        </div>
      </header>

      <article className="thread-detail__body">
        <h2>{threadDetail.title}</h2>
        <div dangerouslySetInnerHTML={{ __html: threadDetail.body }} />
      </article>

      <CommentInput onCreateComment={onCreateComment} />

      <CommentList
        comments={threadDetail.comments}
        authUser={authUser?.id}
        onUpvote={onUpvoteComment}
        onDownvote={onDownvoteComment}
      />
    </section>
  );
}

export default ThreadDetail;
