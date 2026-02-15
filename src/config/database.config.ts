import { registerAs } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export default registerAs('database', (): TypeOrmModuleOptions => ({
    type: process.env.DB_TYPE as 'postgres' | 'mysql' | 'sqlite' | 'mariadb',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT!, 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    autoLoadEntities: process.env.DB_AUTO_LOAD_ENTITIES === 'true',
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
}))