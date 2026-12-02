import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common'
import { Request } from 'express'
import { AuthGuard } from '@nestjs/passport'
import { BookingsService } from './bookings.service.js'
import { CreateBookingDto } from './dto/create-booking.dto.js'
import { Roles } from '../auth/roles.decorator.js'
import { RolesGuard } from '../auth/roles.guard.js'

@Controller('bookings')
@UseGuards(AuthGuard('jwt'))
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  @Post()
  create(
    @Req() req: Request & { user: { userId: number } },
    @Body() dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(req.user.userId, dto)
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findAll() {
    return this.bookingsService.findAll()
  }
}