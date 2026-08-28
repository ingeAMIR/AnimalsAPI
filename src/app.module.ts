import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './config/typeorm.config';
import { AnimalsModule } from './animals/animals.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    AnimalsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }