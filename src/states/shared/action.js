import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import { allThreadsActionCreator, toggleDownVoteThreadActionCreator, toggleNeutralizeVoteThreadActionCreator, toggleUpVoteThreadActionCreator } from '../threads/action';
import { receiveUsersActionCreator } from '../users/action';

function asyncGetUsersAndThreads() {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      const users = await api.getAllUsers();
      const threads = await api.getAllThreads();

      dispatch(receiveUsersActionCreator(users));
      dispatch(allThreadsActionCreator(threads));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}


function asyncToggleVoteThreadActionCreator(threadId, voteType) {
  return async (dispatch, getState) => {
    dispatch(showLoading());
    const { authUser, threads } = getState();
    if (!authUser) return;

    const userId = authUser.id;
    const thread = threads.find((thread) => thread.id === threadId);

    const hadUp = thread.upVotesBy.includes(userId);
    const hadDown = thread.downVotesBy.includes(userId);
    const alreadyVoted = voteType === 'up' ? hadUp : hadDown;

    try {
      if (alreadyVoted) {
        dispatch(toggleNeutralizeVoteThreadActionCreator({ threadId, userId }));
        await api.neutralVoteThread(threadId);
      } else if (voteType === 'up') {
        dispatch(toggleUpVoteThreadActionCreator({ threadId, userId }));
        await api.upVoteThread(threadId);
      } else {
        dispatch(toggleDownVoteThreadActionCreator({ threadId, userId }));
        await api.downVoteThread(threadId);
      }
    } catch (error) {
      alert(error.message);
      if (hadUp) {
        dispatch(toggleUpVoteThreadActionCreator({ threadId, userId }));
      } else if (hadDown) {
        dispatch(toggleDownVoteThreadActionCreator({ threadId, userId }));
      } else {
        dispatch(toggleNeutralizeVoteThreadActionCreator({ threadId, userId }));
      }
    }
    dispatch(hideLoading());
  };
}

export {
  asyncGetUsersAndThreads,
  asyncToggleVoteThreadActionCreator
};