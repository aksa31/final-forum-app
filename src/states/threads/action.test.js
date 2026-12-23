/**
 * skenario test
 *
 * - asyncAllThreadsActionCreator thunk
 *  - should dispatch action correctly when data fetching success
 *  - should dispatch action and call alert correctly when data fetching failed
 *
 * - asyncCreateThreadsActionCreator thunk
 *  - should dispatch action and return success status when creating thread success
 *  - should dispatch action, call alert, and return error status when creating thread failed
 */

import {
  describe,
  beforeEach,
  afterEach,
  it,
  vi,
  expect,
} from 'vitest';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import {
  asyncAllThreadsActionCreator,
  asyncCreateThreadsActionCreator,
  allThreadsActionCreator,
  createThreadsActionCreator,
} from './action';

const fakeThreadsResponse = [
  {
    id: 'thread-1',
    title: 'Thread Pertama',
    body: 'Ini adalah thread pertama',
    category: 'General',
    createdAt: '2021-06-21T07:00:00.000Z',
    ownerId: 'user-1',
    upVotesBy: [],
    downVotesBy: [],
    totalComments: 0,
  },
];

const fakeThreadResponse = {
  id: 'thread-2',
  title: 'Thread Kedua',
  body: 'Ini adalah thread kedua',
  category: 'General',
  createdAt: '2021-06-21T08:00:00.000Z',
  ownerId: 'user-1',
  upVotesBy: [],
  downVotesBy: [],
  totalComments: 0,
};

const fakeErrorResponse = new Error('Ups, something went wrong');

describe('asyncAllThreadsActionCreator thunk', () => {
  beforeEach(() => {
    api._getAllThreads = api.getAllThreads;
  });

  afterEach(() => {
    api.getAllThreads = api._getAllThreads;
    delete api._getAllThreads;
  });

  it('should dispatch action correctly when data fetching success', async () => {
    // arrange
    api.getAllThreads = () => Promise.resolve(fakeThreadsResponse);
    const dispatch = vi.fn();

    // action
    await asyncAllThreadsActionCreator()(dispatch);

    // assert
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(allThreadsActionCreator(fakeThreadsResponse));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should dispatch action and call alert correctly when data fetching failed', async () => {
    // arrange
    api.getAllThreads = () => Promise.reject(fakeErrorResponse);
    const dispatch = vi.fn();
    window.alert = vi.fn();

    // action
    await asyncAllThreadsActionCreator()(dispatch);

    // assert
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
    expect(window.alert).toHaveBeenCalledWith(fakeErrorResponse.message);
  });
});

describe('asyncCreateThreadsActionCreator thunk', () => {
  beforeEach(() => {
    api._createThreads = api.createThreads;
  });

  afterEach(() => {
    api.createThreads = api._createThreads;
    delete api._createThreads;
  });

  it('should dispatch action and return success status when creating thread success', async () => {
    // arrange
    api.createThreads = () => Promise.resolve(fakeThreadResponse);
    const dispatch = vi.fn();

    // action
    const result = await asyncCreateThreadsActionCreator({
      title: 'Thread Kedua',
      body: 'Ini adalah thread kedua',
      category: 'General',
    })(dispatch);

    // assert
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(createThreadsActionCreator(fakeThreadResponse));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
    expect(result).toEqual({ status: 'success' });
  });

  it('should dispatch action, call alert, and return error status when creating thread failed', async () => {
    // arrange
    api.createThreads = () => Promise.reject(fakeErrorResponse);
    const dispatch = vi.fn();
    window.alert = vi.fn();

    // action
    const result = await asyncCreateThreadsActionCreator({
      title: 'Thread Kedua',
      body: 'Ini adalah thread kedua',
      category: 'General',
    })(dispatch);

    // assert
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
    expect(window.alert).toHaveBeenCalledWith(fakeErrorResponse.message);
    expect(result).toEqual({ status: 'error' });
  });
});
