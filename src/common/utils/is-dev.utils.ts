import { ConfigService } from '@nestjs/config';
import * as dotenv from 'dotenv';

dotenv.config();

export const isDev = (consfigService: ConfigService) => {
  const nodeEnv = consfigService.getOrThrow<string>('NODE_ENV');
  return nodeEnv === 'development';
};

export const IS_DEV_ENV = process.env['NODE_ENV'] === 'development';
