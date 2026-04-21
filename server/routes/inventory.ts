import { Router } from 'express';
import { Inventory, RawMaterial } from '../models';
import { authMiddleware, roleMiddleware } from '../middleware';

const router = Router();

router.use(authMiddleware);

// Get all inventory
router.get('/', async (req, res) => {
  try {
    const inventory = await Inventory.findAll({
      include: [RawMaterial]
    });
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch' });
  }
});

// Receive goods into inventory
router.post('/receive', roleMiddleware(['Admin', 'Warehouse']), async (req, res) => {
  try {
    const inventory = await Inventory.create({
      ...req.body,
      status: 'Pending QC' // Default status
    });
    res.status(201).json(inventory);
  } catch (error) {
    res.status(500).json({ message: 'Failed to receive goods' });
  }
});

// QC actions on inventory
router.put('/:id/qc', roleMiddleware(['Admin', 'QC']), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await Inventory.update({ status }, { where: { id } });
    const updated = await Inventory.findByPk(id, { include: [RawMaterial] });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update QC status' });
  }
});

export default router;
