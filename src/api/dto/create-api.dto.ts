import { Type } from "class-transformer";
import { IsBoolean, IsDate, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { members_gender } from "generated/prisma/enums";

export class CreateApiDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsEnum(members_gender)
  gender: members_gender;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  birth_date: Date;

  @IsNotEmpty()
  @IsBoolean()
  banned: boolean;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  created_at: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  updated_at: Date;
}
