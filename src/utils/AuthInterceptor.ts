import { base } from '../api';
import { handleDeactivated, hasSession, signOutDeactivated } from './deactivatedAccount';

// Once for the app: a request refused because the account was deactivated signs the customer out
base.axios.interceptors.response.use((response) => response, handleDeactivated(signOutDeactivated, hasSession));

export const addAuthInterceptor = (token: string) => {
  base.axios.interceptors.request.use((config: any) => {
		config.headers.authorization = `Bearer ${token}`;
		return config;
	});	
};
