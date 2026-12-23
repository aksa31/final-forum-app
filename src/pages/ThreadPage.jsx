import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import ThreadInput from '../components/ThreadInput';
import { useEffect, useState } from 'react';
import ThreadList from '../components/ThreadList';
import { asyncGetUsersAndThreads, asyncToggleVoteThreadActionCreator } from '../states/shared/action';
import FilterList from '../components/FilterList';
import { asyncCreateThreadsActionCreator } from '../states/threads/action';
import { useNavigate } from 'react-router-dom';

function ThreadPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('');
  const {
    threads = [],
    users = [],
    authUser,
  } = useSelector((states) => states);

  useEffect(() => {
    dispatch(asyncGetUsersAndThreads());
  }, [dispatch]);

  const filteredThreads = selectedCategory
    ? threads.filter((thread) => thread.category === selectedCategory)
    : threads;

  const threadList = filteredThreads.map((thread) => ({
    ...thread,
    user: users.find((user) => user.id === thread.ownerId),
    authUser: authUser.id,
  }));

  const categories = [...new Set(threads.map((thread) => thread.category))];

  const onSelectCategory = (category) => {
    setSelectedCategory((prev) => (prev === category ? '' : category));
  };

  const onCreate = async ({ title, body, category }) => {
    const result = await dispatch(asyncCreateThreadsActionCreator({ title, body, category }));
    if (result?.status === 'success') {
      navigate('/');
    }
  };

  const onUpVote = (threadId) => {
    dispatch(asyncToggleVoteThreadActionCreator(threadId, 'up'));
  };

  const onDownVote = (threadId) => dispatch(asyncToggleVoteThreadActionCreator(threadId, 'down'));

  return (
    <section className="thread-page">
      <div className="thread-page__item">
        <ThreadInput onCreate={onCreate} />
        <ThreadList threads={threadList} onUpvote={onUpVote} onDownvote={onDownVote} />
      </div>
      <div className="thread-page__filter">
        <FilterList
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
      </div>
    </section>
  );
}

ThreadPage.propTypes = {
  onSignOut: PropTypes.func.isRequired,
};

export default ThreadPage;