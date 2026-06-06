import { RFQRepository } from '../repository/rfq.repository';
import { RFQStatus } from '@prisma/client';

const rfqRepository = new RFQRepository();

export class RFQService {
  async getAllRFQs() {
    return rfqRepository.findAll();
  }

  async getRFQById(id: string) {
    return rfqRepository.findById(id);
  }

  async createRFQ(data: any) {
    if (new Date(data.deadline) <= new Date()) {
      throw new Error('Deadline must be in the future');
    }
    return rfqRepository.create(data);
  }

  async publishRFQ(id: string) {
    return rfqRepository.updateStatus(id, RFQStatus.PUBLISHED);
  }

  async closeRFQ(id: string) {
    return rfqRepository.updateStatus(id, RFQStatus.CLOSED);
  }
}
