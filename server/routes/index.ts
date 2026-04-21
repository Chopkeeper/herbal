import { Router } from 'express';
import authRoutes from './auth';
import materialsRoutes from './materials';
import inventoryRoutes from './inventory';
import purchaseRoutes from './purchases';
import productionRoutes from './production';

const router = Router();

router.use('/auth', authRoutes);
router.use('/materials', materialsRoutes);
router.use('/inventory', inventoryRoutes);
router.use('/purchases', purchaseRoutes);
router.use('/production', productionRoutes);

export default router;
