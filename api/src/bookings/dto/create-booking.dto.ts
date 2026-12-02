import {
  IsDateString,
  IsInt,
  IsPositive,
} from 'class-validator'

export class CreateBookingDto {
  @IsInt()
  @IsPositive()
  spaceId: number

  @IsDateString()
  date: string

  @IsDateString()
  startTime: string

  @IsDateString()
  endTime: string
}