import { Module } from '@nestjs/common';
import { AccountOpeningsModule } from './account-opening/account-openings.module';

@Module({
  imports: [AccountOpeningsModule],
})
export class AppModule {}
