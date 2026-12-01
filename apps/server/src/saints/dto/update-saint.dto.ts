import { IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateSaintDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  name?: string | null;
}
