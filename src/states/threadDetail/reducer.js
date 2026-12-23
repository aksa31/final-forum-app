import { ActionType } from './action';

function threadDetailReducer(threadDetail = null, action = {}) {
  switch (action.type) {
  case ActionType.RECEIVE_THREAD_DETAIL:
    return action.payload.threadDetail;
  case ActionType.CLEAR_THREAD_DETAIL:
    return null;
  case ActionType.ADD_COMMENT:
    return {
      ...threadDetail,
      comments: [action.payload.comment, ...threadDetail.comments],
    };
  case ActionType.UP_VOTE_COMMENT:
    return {
      ...threadDetail,
      comments: threadDetail.comments.map((comment) => {
        if (comment.id !== action.payload.commentId) return comment;
        return {
          ...comment,
          upVotesBy: comment.upVotesBy.includes(action.payload.userId)
            ? comment.upVotesBy
            : comment.upVotesBy.concat([action.payload.userId]),
          downVotesBy: comment.downVotesBy.filter((id) => id !== action.payload.userId),
        };
      }),
    };
  case ActionType.DOWN_VOTE_COMMENT:
    return {
      ...threadDetail,
      comments: threadDetail.comments.map((comment) => {
        if (comment.id !== action.payload.commentId) return comment;
        return {
          ...comment,
          downVotesBy: comment.downVotesBy.includes(action.payload.userId)
            ? comment.downVotesBy
            : comment.downVotesBy.concat([action.payload.userId]),
          upVotesBy: comment.upVotesBy.filter((id) => id !== action.payload.userId),
        };
      }),
    };
  case ActionType.NEUTRALIZE_VOTE_COMMENT:
    return {
      ...threadDetail,
      comments: threadDetail.comments.map((comment) => {
        if (comment.id !== action.payload.commentId) return comment;
        return {
          ...comment,
          upVotesBy: comment.upVotesBy.filter((id) => id !== action.payload.userId),
          downVotesBy: comment.downVotesBy.filter((id) => id !== action.payload.userId),
        };
      }),
    };
  default:
    return threadDetail;
  }
}

export default threadDetailReducer;
