import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common'
import { Request } from 'express'
import { AuthGuard } from '@nestjs/passport'
import { BorrowRequestsService } from './borrow-requests.service.js'
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js'
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js'
import { Roles } from '../auth/roles.decorator.js'
import { RolesGuard } from '../auth/roles.guard.js'

@Controller('borrow-requests')
@UseGuards(AuthGuard('jwt'))
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  @Post()
  create(
    @Req() req: Request & { user: { userId: number } },
    @Body() dto: CreateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.create(req.user.userId, dto)
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findAll() {
    return this.borrowRequestsService.findAll()
  }

  @Patch(':id/status')
@UseGuards(RolesGuard)
@Roles('LIBRARIAN')
updateStatus(
  @Param('id', ParseIntPipe) id: number,
  @Body() dto: UpdateBorrowRequestDto,
) {
  return this.borrowRequestsService.updateStatus(id, dto)
}
}