import { registerAs } from "@nestjs/config";
import packageJson from '../../package.json';

export default registerAs('app', () => ({
    port: parseInt(process.env.PORT!, 10) || 3000,
    env: process.env.NODE_ENV || 'DEV',
    host: process.env.APP_HOST || 'localhost',
    prefix: process.env.APP_PREFIX || 'api',
    name: process.env.APP_NAME,
    version: packageJson.version,
    description: process.env.APP_DESCRIPTION,
}))