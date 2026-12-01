import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { SaintsController } from "./saints.controller";
import { SaintsService } from "./saints.service";

@Module({
  imports: [AuthModule],
  controllers: [SaintsController],
  providers: [SaintsService],
})
export class SaintsModule {}
