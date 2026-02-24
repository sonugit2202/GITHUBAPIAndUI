import dotenv from 'dotenv';
dotenv.config({ path: './env/.env' });

export default {
  baseURL: process.env.GITHUB_API_URL,
  token: process.env.GITHUB_TOKEN,
  username: process.env.GITHUB_USERNAME
};  