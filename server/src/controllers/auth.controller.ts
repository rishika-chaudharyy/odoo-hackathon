import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

const userService = new UserService();

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const user = await userService.register(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { user, token } = await userService.login(email, password);
      res.json({ success: true, data: user, token });
    } catch (error: any) {
      res.status(401).json({ success: false, message: error.message });
    }
  }

  static async forgotPassword(req: Request, res: Response) {
    try {
      const { email } = req.body;
      // In a real app, send reset email here
      res.json({ success: true, message: 'Password reset link sent to your email' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async me(req: any, res: Response) {
    res.json({ success: true, data: req.user });
  }
}
