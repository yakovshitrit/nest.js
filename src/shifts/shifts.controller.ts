import { Controller, Get } from '@nestjs/common';

@Controller('shifts')
export class ShiftsController {
  @Get()
  getShifts() {
    return [
      { id: 1, startTime: '08:00', endTime: '16:00', location: 'Gate A' },
      { id: 2, startTime: '16:00', endTime: '00:00', location: 'Gate B' },
    ];
  }
}