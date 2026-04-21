import { Router } from 'express';
import { ProductionOrder, RawMaterial } from '../models';
import { authMiddleware, roleMiddleware } from '../middleware';

const router = Router();

router.use(authMiddleware);

// Get all POs
router.get('/', async (req, res) => {
  try {
    const orders = await ProductionOrder.findAll({
      include: [RawMaterial]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch' });
  }
});

// Create PO
router.post('/', roleMiddleware(['Admin', 'Production']), async (req, res) => {
  try {
    const order = await ProductionOrder.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create work order' });
  }
});

// Update PO Status
router.put('/:id/status', roleMiddleware(['Admin', 'Production', 'QC']), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await ProductionOrder.update({ status }, { where: { id } });
    const updated = await ProductionOrder.findByPk(id);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update work order status' });
  }
});

export default router;
