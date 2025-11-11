import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'YOUR_DB_USERNAME',
      password: 'YOUR_DB_PASSWORD',
      database: 'YOUR_DB_NAME',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // dev me true, prod me false
    }),
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
