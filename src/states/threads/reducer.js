import { ActionType } from './action';

function threadsReducer(threads = [], action = {}) {
  switch (action.type) {
    case ActionType.ALL_THREADS:
      return action.payload.threads;
    case ActionType.CREATE_THREADS:
      return [action.payload.thread, ...threads];

    case ActionType.UP_VOTE_THREAD: {
      const { threadId, userId } = action.payload;
      return threads.map((thread) => {
        if (thread.id !== threadId) return thread;
        return {
          ...thread,
          upVotesBy: thread.upVotesBy.includes(userId)
            ? thread.upVotesBy
            : [...thread.upVotesBy, userId],
          downVotesBy: thread.downVotesBy.filter((id) => id !== userId),
        };
      });
    }

    case ActionType.DOWN_VOTE_THREAD: {
      const { threadId, userId } = action.payload;
      return threads.map((thread) => {
        if (thread.id !== threadId) return thread;
        return {
          ...thread,
          upVotesBy: thread.upVotesBy.filter((id) => id !== userId),
          downVotesBy: thread.downVotesBy.includes(userId)
            ? thread.downVotesBy
            : [...thread.downVotesBy, userId],
        };
      });
    }

    case ActionType.NEUTRALIZE_VOTE_THREAD: {
      const { threadId, userId } = action.payload;
      return threads.map((thread) => {
        if (thread.id !== threadId) return thread;
        return {
          ...thread,
          upVotesBy: thread.upVotesBy.filter((id) => id !== userId),
          downVotesBy: thread.upVotesBy.filter((id) => id !== userId),
        };
      });
    }
    default:
      return threads;
  }
}

export default threadsReducer;