
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js'
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js'
import { calculateFine } from './fine-calculator.js'

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    })

    if (!book) {
      throw new NotFoundException('Book not found')
    }

    const activeRequests = await this.prisma.borrowRequest.count({
      where: {
        bookId: dto.bookId,
        status: {
          in: ['PENDING', 'APPROVED', 'BORROWED'],
        },
      },
    })

    if (activeRequests >= book.totalCopies) {
      throw new BadRequestException('No copies are currently available')
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
      },
      include: {
        book: true,
      },
    })
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        book: true,
      },
      orderBy: { createdAt: 'desc' },
    })
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    })

    if (!request) {
      throw new NotFoundException('Borrow request not found')
    }

    const validStatuses = [
      'PENDING',
      'APPROVED',
      'REJECTED',
      'BORROWED',
      'RETURNED',
    ]

    if (!validStatuses.includes(dto.status)) {
      throw new BadRequestException('Invalid borrow request status')
    }

    const returnDate = new Date()
    const isReturned = dto.status === 'RETURNED'

    let fineAmount = request.fineAmount
    let returnedAt = request.returnedAt

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : request.dueDate

    if (isReturned) {
      if (dueDate === null) {
        throw new BadRequestException(
          'A due date must be set before returning a book',
        )
      }

      const fineRate = Number(process.env.FINE_RATE_PER_DAY ?? 5)
fineAmount = calculateFine(dueDate, returnDate, fineRate)
      returnedAt = returnDate
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        dueDate,
        ...(isReturned ? { fineAmount, returnedAt } : {}),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        book: true,
      },
    })
  }
}
