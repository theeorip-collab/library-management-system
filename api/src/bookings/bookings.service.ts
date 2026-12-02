import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateBookingDto } from './dto/create-booking.dto.js'

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    })

    if (!space) {
      throw new NotFoundException('Space not found')
    }

    const date = new Date(dto.date)
    const startTime = new Date(dto.startTime)
    const endTime = new Date(dto.endTime)

    if (
      isNaN(date.getTime()) ||
      isNaN(startTime.getTime()) ||
      isNaN(endTime.getTime())
    ) {
      throw new BadRequestException('Invalid booking date or time')
    }

    if (endTime <= startTime) {
      throw new BadRequestException(
        'End time must be later than start time',
      )
    }

    const conflictingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date,
        status: { not: 'CANCELLED' },
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    })

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked for that time',
      )
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date,
        startTime,
        endTime,
      },
      include: {
        space: true,
      },
    })
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        space: true,
      },
      orderBy: { date: 'asc' },
    })
  }
}