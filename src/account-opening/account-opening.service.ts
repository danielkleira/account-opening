import { Injectable } from '@nestjs/common';
import { CreateAccountOpeningDto } from './dto/create-account-opening.dto';

@Injectable()
export class AccountOpeningService {
  create(body: CreateAccountOpeningDto) {
    return {
      id: 1,
      cpf: body.cpf,
      name: body.name,
      email: body.email,
      status: 'PENDING_KYC',
    };
  }
}
