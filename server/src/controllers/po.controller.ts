import { Request, Response } from 'express';
import { POService } from '../services/po.service';

const poService = new POService();

export class POController {
  async create(req: Request, res: Response) {
    try {
      const po = await poService.createPOFromQuotation(req.body.quotationId, req.body.managerId);
      res.status(201).json(po);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const pos = await poService.getAllPOs();
      res.json(pos);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const po = await poService.updatePOStatus(req.params.id as string, req.body.status);
      res.json(po);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
