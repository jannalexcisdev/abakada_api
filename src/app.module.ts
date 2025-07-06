import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './database/data_source';
import { UserModule } from './modules/user/user.module';
import { LoanEncodingModule } from './loan-encoding/loan-encoding.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    UserModule,
    LoanEncodingModule,
  ],
  // controllers: [AppController, UserController],
  // providers: [AppService, UserService],
})
export class AppModule { }
