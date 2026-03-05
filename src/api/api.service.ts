import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateApiDto } from './dto/create-api.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ApiService {
  constructor(private readonly db : PrismaService){}

  async pay(id : number){
    const paid_at = new Date();
    const amount = 5000;

    const member = await this.db.members.findUnique({
      where: {id}
    })

    if(!member){
      throw new NotFoundException("There is no member with this id")
    }

    const payments = await this.db.payments.findMany({
      where: {member_id: id}
    })

    const month = paid_at.getMonth();
    if(payments[0]){
      payments.forEach(payment => {
        if(payment.paid_at.getMonth() == month){
          throw new ConflictException("Already payed this month")
        }
      });
    }

    return this.db.payments.create({
      data: {
        member_id: id,
        amount: amount,
        paid_at: paid_at
      }
    })
  }

  create(createApiDto: CreateApiDto) {
    return this.db.members.create({
      data:createApiDto,
      select:{
        name: true,
        gender: true,
        birth_date: true
      }
    });
  }

  findAll() {
    return this.db.members.findMany({
      omit: {
        banned: true,
        updated_at: true,
      }
    });
  }
}
