export type SauceUser = {
  username: string;
  password: string;
};

export const standardUser = (): SauceUser => ({
  username: process.env.SAUCE_USER ?? 'standard_user',
  password: process.env.SAUCE_PASS ?? 'secret_sauce',
});
