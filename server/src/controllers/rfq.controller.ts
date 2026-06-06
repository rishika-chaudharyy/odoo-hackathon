import { Request, Response } from 'express';
import { RFQService } from '../services/rfq.service';

const rfqService = new RFQService();

export class RFQController {
  static async getAll(req: Request, res: Response) {
    try {
      const rfqs = await rfqService.getAllRFQs();
      res.json({ success: true, data: rfqs });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getOne(req: Request, res: Response) {
    try {
      const rfq = await rfqService.getRFQById(req.params.id as string);
      if (!rfq) return res.status(404).json({ success: false, message: 'RFQ not found' });
      res.json({ success: true, data: rfq });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async create(req: any, res: Response) {
    try {
      const rfqData = {
        ...req.body,
        createdById: req.user.id
      };
      const rfq = await rfqService.createRFQ(rfqData);
      res.status(201).json({ success: true, data: rfq });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async publish(req: Request, res: Response) {
    try {
      const rfq = await rfqService.publishRFQ(req.params.id as string);
      res.json({ success: true, data: rfq });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}
