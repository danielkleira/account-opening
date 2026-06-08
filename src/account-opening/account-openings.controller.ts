import { Body, Controller, Post } from '@nestjs/common';
import { AccountOpeningService } from './account-opening.service';
import { CreateAccountOpeningDto } from './dto/create-account-opening.dto';

@Controller('account-openings')
export class AccountOpeningsController {
  constructor(private readonly AccountOpeningService: AccountOpeningService) {}

  @Post()
  create(@Body() body: CreateAccountOpeningDto) {
    return this.AccountOpeningService.create(body);
  }
}
