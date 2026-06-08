import { IsEmail, IsString } from 'class-validator';

export class CreateAccountOpeningDto {
  @IsString()
  cpf!: string;

  @IsString()
  name!: string;

  @IsEmail()
  email!: string;
}
