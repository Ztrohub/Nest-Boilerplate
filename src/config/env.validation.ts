import { plainToInstance } from "class-transformer";
import { IsBoolean, IsIn, IsNumber, IsString, validateSync } from "class-validator";

class EnvironmentVariables {
    // Application
    @IsNumber()
    PORT: number;

    @IsIn(['DEV', 'PROD'])
    NODE_ENV: string;

    @IsString()
    APP_HOST: string;

    @IsString()
    APP_PREFIX: string;

    @IsString()
    APP_NAME: string;

    @IsString()
    APP_DESCRIPTION: string;


    // Database
    @IsIn(['postgres', 'mysql', 'sqlite', 'mariadb'])
    DB_TYPE: string;

    @IsString()
    DB_HOST: string;

    @IsNumber()
    DB_PORT: number;

    @IsString()
    DB_USERNAME: string;

    @IsString()
    DB_PASSWORD: string;
    
    @IsString()
    DB_DATABASE: string;

    @IsBoolean()
    DB_AUTO_LOAD_ENTITIES: boolean;
}

export function validate(config: Record<string, unknown>) {
    const validatedConfig = plainToInstance(EnvironmentVariables, config, {
        enableImplicitConversion: true,
    });
    
    const errors = validateSync(validatedConfig, {
        skipMissingProperties: false,
    });

    if (errors.length > 0) {
        throw new Error(`Environment validation failed: ${errors.toString()}`);
    }

    return validatedConfig;
}