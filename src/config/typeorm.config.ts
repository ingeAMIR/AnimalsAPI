import { DataSource, DataSourceOptions } from 'typeorm';
import { envs } from './envs';
import { Animal } from '../animals/entities/animal.entity';

export const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    host: envs.DB_HOST,
    port: envs.DB_PORT,
    username: envs.DB_USER,
    password: envs.DB_PASSWORD,
    database: envs.DB_NAME,
    entities: [Animal],
    migrations: [__dirname + '/../migrations/*{.ts,.js}'],
    synchronize: false, // ¡Siempre false cuando se usan migraciones!
    logging: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;