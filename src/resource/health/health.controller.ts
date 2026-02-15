import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HealthCheck, HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';

@Controller({
    path: 'health',
    version: VERSION_NEUTRAL
})
export class HealthController {
    constructor(
        private health: HealthCheckService,
        private db: TypeOrmHealthIndicator,
        private configService: ConfigService
    ) {}

    @Get()
    @HealthCheck()
    check() {
        const name = this.configService.get<string>('app.name');
        const description = this.configService.get<string>('app.description');
        const version = this.configService.get<string>('app.version');

        return this.health.check([
        async () =>
            this.db.pingCheck('database'),
        ]).then((result) => ({
        status: 'ok',
        app: {
            name,
            description,
            version,
            uptime: process.uptime(),
        },
        database: result.details.database,
        timestamp: new Date().toISOString(),
        }));
    }
}
