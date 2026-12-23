import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';

const ActionType = {
  ALL_THREADS: 'ALL_THREADS',
  CREATE_THREADS: 'CREATE_THREADS',
  UP_VOTE_THREAD: 'UP_VOTE_THREAD',
  DOWN_VOTE_THREAD: 'DOWN_VOTE_THREAD',
  NEUTRALIZE_VOTE_THREAD: 'NEUTRALIZE_VOTE_THREAD',
};

function allThreadsActionCreator(threads) {
  return {
    type: ActionType.ALL_THREADS,
    payload: {
      threads
    }
  };
}

function createThreadsActionCreator(thread) {
  return {
    type: ActionType.CREATE_THREADS,
    payload: {
      thread
    }
  };
}

function asyncAllThreadsActionCreator() {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      const thread = await api.getAllThreads();
      dispatch(allThreadsActionCreator(thread));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}


function asyncCreateThreadsActionCreator({ title, body, category = '' }) {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      const thread = await api.createThreads({ title, body, category });
      dispatch(createThreadsActionCreator(thread));
      dispatch(hideLoading());
      return { status: 'success' };
    } catch (error) {
      alert(error.message);
      dispatch(hideLoading());
      return { status: 'error' };
    }
  };
}

function toggleUpVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.UP_VOTE_THREAD,
    payload: {
      threadId,
      userId
    }
  };
}

function toggleDownVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.DOWN_VOTE_THREAD,
    payload: {
      threadId,
      userId
    }
  };
}

function toggleNeutralizeVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.NEUTRALIZE_VOTE_THREAD,
    payload: {
      threadId,
      userId
    }
  };
}


export {
  ActionType,
  allThreadsActionCreator,
  createThreadsActionCreator,
  asyncAllThreadsActionCreator,
  asyncCreateThreadsActionCreator,
  toggleUpVoteThreadActionCreator,
  toggleDownVoteThreadActionCreator,
  toggleNeutralizeVoteThreadActionCreator
};

