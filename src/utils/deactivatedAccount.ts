// An admin can deactivate a customer's account (owner, 2026-12-16): from then on the server refuses
// every request with 'user-subscription-canceled'. A customer already in the app is signed out at once
// instead of seeing pages fail; signing in again shows them the "account deactivated" message.
export const DEACTIVATED_CODE = 'user-subscription-canceled';

// Only with a session: the sign-in request of a deactivated account gets the same answer, and the
// login page shows its own message for it
export const handleDeactivated = (signOut: () => void, isSignedIn: () => boolean) => (error: any) => {
  if (error?.response?.data?.message === DEACTIVATED_CODE && isSignedIn()) signOut();
  return Promise.reject(error);
};

export const hasSession = () => !!localStorage.getItem('authToken');

export const signOutDeactivated = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('authToken');
  window.location.replace('/login');
};
