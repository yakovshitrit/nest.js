import { Controller,Get } from '@nestjs/common';

@Controller('assignments')
export class AssignmentsController {
    @Get()
    getassigments(){
        return{message:`fhajnc`}
    }}