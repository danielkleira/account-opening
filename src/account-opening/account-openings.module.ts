import { Module } from '@nestjs/common';
import { AccountOpeningsController } from './account-openings.controller';
import { AccountOpeningService } from './account-opening.service';

@Module({
  controllers: [AccountOpeningsController],
  providers: [AccountOpeningService],
})
export class AccountOpeningsModule {}
