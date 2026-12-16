import { handleDeactivated } from '../utils/deactivatedAccount';

// An admin deactivated the account while the customer was in the app (owner, 2026-12-16): the next
// request is refused with 'user-subscription-canceled', and the app signs out at once
describe('a request refused because the account was deactivated', () => {
  it('signs out and rejects the request as before', async () => {
    const signOut = jest.fn();
    const error = { response: { status: 400, data: { message: 'user-subscription-canceled' } } };
    await expect(handleDeactivated(signOut, () => true)(error)).rejects.toBe(error);
    expect(signOut).toHaveBeenCalledTimes(1);
  });

  it('any other error only rejects', async () => {
    const signOut = jest.fn();
    const error = { response: { status: 400, data: { message: 'fields-empty' } } };
    await expect(handleDeactivated(signOut, () => true)(error)).rejects.toBe(error);
    await expect(handleDeactivated(signOut, () => true)({})).rejects.toEqual({});
    expect(signOut).not.toHaveBeenCalled();
  });

  it('on the sign-in page (no session yet) it does not sign out, so the login message stays', async () => {
    const signOut = jest.fn();
    const error = { response: { status: 400, data: { message: 'user-subscription-canceled' } } };
    await expect(handleDeactivated(signOut, () => false)(error)).rejects.toBe(error);
    expect(signOut).not.toHaveBeenCalled();
  });
});
