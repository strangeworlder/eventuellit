import { IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator";

export class UpdateSaintNoteDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  characterId?: number | null;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  customSignature?: string | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  episodeId?: number | null;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string | null;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(20000)
  content?: string;
}
