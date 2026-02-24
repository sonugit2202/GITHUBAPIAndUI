import dotenv from 'dotenv';
dotenv.config({ path: './env/.env' });

export default {
  baseURL: process.env.GITHUB_UI_URL,
  username: process.env.GITHUB_USERNAME,
  password: process.env.GITHUB_PASSWORD
};