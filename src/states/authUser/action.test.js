/**
 * skenario test
 *
 * - asyncSetAuthUser thunk
 *   - should dispatch action correctly when login success
 *   - should call alert when login failed
 *
 * - asyncUnsetAuthUser thunk
 *   - should dispatch unsetAuthUserActionCreator and clear access token
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import api from '../../utils/api';
import {
  asyncSetAuthUser,
  asyncUnsetAuthUser,
  setAuthUserActionCreator,
  unsetAuthUserActionCreator,
} from './action';

const fakeProfile = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://generated-image-url.jpg',
};

const fakeErrorResponse = new Error('Ups, something went wrong');

describe('asyncSetAuthUser thunk', () => {
  beforeEach(() => {
    api._login = api.login;
    api._getOwnProfile = api.getOwnProfile;
    api._putAccessToken = api.putAccessToken;
  });

  afterEach(() => {
    api.login = api._login;
    api.getOwnProfile = api._getOwnProfile;
    api.putAccessToken = api._putAccessToken;
    delete api._login;
    delete api._getOwnProfile;
    delete api._putAccessToken;
  });

  it('should dispatch action correctly when login success', async () => {
    // arrange
    api.login = () => Promise.resolve('fake-token');
    api.getOwnProfile = () => Promise.resolve(fakeProfile);
    api.putAccessToken = vi.fn();
    const dispatch = vi.fn();

    // action
    await asyncSetAuthUser({ email: 'john@example.com', password: 'secret' })(dispatch);

    // assert
    expect(api.putAccessToken).toHaveBeenCalledWith('fake-token');
    expect(dispatch).toHaveBeenCalledWith(setAuthUserActionCreator(fakeProfile));
  });

  it('should call alert when login failed', async () => {
    // arrange
    api.login = () => Promise.reject(fakeErrorResponse);
    const dispatch = vi.fn();
    window.alert = vi.fn();

    // action
    await asyncSetAuthUser({ email: 'john@example.com', password: 'wrong' })(dispatch);

    // assert
    expect(window.alert).toHaveBeenCalledWith(fakeErrorResponse.message);
  });
});

describe('asyncUnsetAuthUser thunk', () => {
  beforeEach(() => {
    api._putAccessToken = api.putAccessToken;
  });

  afterEach(() => {
    api.putAccessToken = api._putAccessToken;
    delete api._putAccessToken;
  });

  it('should dispatch unsetAuthUserActionCreator and clear access token', () => {
    // arrange
    api.putAccessToken = vi.fn();
    const dispatch = vi.fn();

    // action
    asyncUnsetAuthUser()(dispatch);

    // assert
    expect(dispatch).toHaveBeenCalledWith(unsetAuthUserActionCreator());
    expect(api.putAccessToken).toHaveBeenCalledWith('');
  });
});
