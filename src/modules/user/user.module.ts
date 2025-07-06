import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModel } from '../../models/user.model';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserModel,
    ])
  ],
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule { }
