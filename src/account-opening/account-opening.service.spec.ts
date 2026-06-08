import { Test, TestingModule } from '@nestjs/testing';
import { AccountOpeningService } from './account-opening.service';

describe('AccountOpeningService', () => {
  let service: AccountOpeningService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AccountOpeningService],
    }).compile();

    service = module.get<AccountOpeningService>(AccountOpeningService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
