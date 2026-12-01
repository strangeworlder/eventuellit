import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../auth/auth.guard";
import { type AuthUser, CurrentUser } from "../auth/current-user.decorator";
import { OptionalJwtAuthGuard } from "../auth/optional-jwt-auth.guard";
import { Roles, RolesGuard } from "../auth/roles.guard";
import { CreateSaintNoteDto } from "./dto/create-saint-note.dto";
import { UpdateSaintDto } from "./dto/update-saint.dto";
import { UpdateSaintNoteDto } from "./dto/update-saint-note.dto";
import { SaintsService } from "./saints.service";

@Controller("saints")
export class SaintsController {
  constructor(private readonly saintsService: SaintsService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  findAll(@CurrentUser() user?: AuthUser) {
    return this.saintsService.findAll(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get("signing-options")
  getSigningOptions(@CurrentUser() user: AuthUser) {
    return this.saintsService.getSigningOptions(user);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get(":rollCode")
  findOne(@Param("rollCode") rollCode: string, @CurrentUser() user?: AuthUser) {
    return this.saintsService.findOne(rollCode, user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("gm")
  @Patch(":rollCode")
  updateSaint(
    @Param("rollCode") rollCode: string,
    @Body() dto: UpdateSaintDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.saintsService.updateSaint(rollCode, dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Post(":rollCode/notes")
  createNote(
    @Param("rollCode") rollCode: string,
    @Body() dto: CreateSaintNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.saintsService.createNote(rollCode, dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(":rollCode/notes/:noteId")
  updateNote(
    @Param("rollCode") rollCode: string,
    @Param("noteId", ParseIntPipe) noteId: number,
    @Body() dto: UpdateSaintNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.saintsService.updateNote(rollCode, noteId, dto, user);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(":rollCode/notes/:noteId")
  deleteNote(
    @Param("rollCode") rollCode: string,
    @Param("noteId", ParseIntPipe) noteId: number,
    @CurrentUser() user: AuthUser,
  ) {
    return this.saintsService.deleteNote(rollCode, noteId, user);
  }
}
