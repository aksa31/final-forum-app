import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';

const ActionType = {
  RECEIVE_THREAD_DETAIL: 'RECEIVE_THREAD_DETAIL',
  CLEAR_THREAD_DETAIL: 'CLEAR_THREAD_DETAIL',
  ADD_COMMENT: 'ADD_COMMENT',
  UP_VOTE_COMMENT: 'UP_VOTE_COMMENT',
  DOWN_VOTE_COMMENT: 'DOWN_VOTE_COMMENT',
  NEUTRALIZE_VOTE_COMMENT: 'NEUTRALIZE_VOTE_COMMENT',
};

function receiveThreadDetailActionCreator(threadDetail) {
  return {
    type: ActionType.RECEIVE_THREAD_DETAIL,
    payload: { threadDetail },
  };
}

function clearThreadDetailActionCreator() {
  return {
    type: ActionType.CLEAR_THREAD_DETAIL,
  };
}

function addCommentActionCreator(comment) {
  return {
    type: ActionType.ADD_COMMENT,
    payload: { comment },
  };
}

function toggleUpVoteCommentActionCreator({ commentId, userId }) {
  return {
    type: ActionType.UP_VOTE_COMMENT,
    payload: { commentId, userId },
  };
}

function toggleDownVoteCommentActionCreator({ commentId, userId }) {
  return {
    type: ActionType.DOWN_VOTE_COMMENT,
    payload: { commentId, userId },
  };
}

function toggleNeutralizeVoteCommentActionCreator({ commentId, userId }) {
  return {
    type: ActionType.NEUTRALIZE_VOTE_COMMENT,
    payload: { commentId, userId },
  };
}

function asyncReceiveThreadDetail(threadId) {
  return async (dispatch) => {
    dispatch(showLoading());
    dispatch(clearThreadDetailActionCreator());
    try {
      const threadDetail = await api.getThreadDetail(threadId);
      dispatch(receiveThreadDetailActionCreator(threadDetail));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}

function asyncCreateComment({ threadId, content }) {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      const comment = await api.createComment({ threadId, content });
      dispatch(addCommentActionCreator(comment));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}

function asyncToggleVoteComment({ threadId, commentId, voteType }) {
  return async (dispatch, getState) => {
    dispatch(showLoading());
    const { authUser, threadDetail } = getState();
    if (!authUser || !threadDetail) return;

    const userId = authUser.id;
    const comment = threadDetail.comments.find((c) => c.id === commentId);
    if (!comment) return;

    const hadUp = comment.upVotesBy.includes(userId);
    const hadDown = comment.downVotesBy.includes(userId);
    const alreadyVoted = voteType === 'up' ? hadUp : hadDown;

    try {
      if (alreadyVoted) {
        dispatch(toggleNeutralizeVoteCommentActionCreator({ commentId, userId }));
        await api.neutralVoteComment({ threadId, commentId });
      } else if (voteType === 'up') {
        dispatch(toggleUpVoteCommentActionCreator({ commentId, userId }));
        await api.upVoteComment({ threadId, commentId });
      } else {
        dispatch(toggleDownVoteCommentActionCreator({ commentId, userId }));
        await api.downVoteComment({ threadId, commentId });
      }
    } catch (error) {
      alert(error.message);
      if (hadUp) {
        dispatch(toggleUpVoteCommentActionCreator({ commentId, userId }));
      } else if (hadDown) {
        dispatch(toggleDownVoteCommentActionCreator({ commentId, userId }));
      } else {
        dispatch(toggleNeutralizeVoteCommentActionCreator({ commentId, userId }));
      }
    }
    dispatch(hideLoading());
  };
}

export {
  ActionType,
  receiveThreadDetailActionCreator,
  clearThreadDetailActionCreator,
  addCommentActionCreator,
  toggleUpVoteCommentActionCreator,
  toggleDownVoteCommentActionCreator,
  toggleNeutralizeVoteCommentActionCreator,
  asyncReceiveThreadDetail,
  asyncCreateComment,
  asyncToggleVoteComment,
};
