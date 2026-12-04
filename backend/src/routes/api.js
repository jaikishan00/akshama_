import { Router } from 'express';
import {
  getHealth,
  getHomeData,
  getSectionContent,
} from '../controllers/contentController.js';
import { createTool, listTools } from '../controllers/toolsController.js';
import { listApplications } from '../controllers/applicationsController.js';
import { searchSite } from '../controllers/searchController.js';
import { listContactMessages, submitContact } from '../controllers/contactController.js';

const router = Router();

router.get('/health', getHealth);
router.get('/content/home', getHomeData);
router.get('/content/about', getSectionContent('about'));
router.get('/content/ml', getSectionContent('ml'));
router.get('/content/future', getSectionContent('future'));

router.get('/tools', listTools);
router.post('/tools', createTool);

router.get('/applications', listApplications);
router.get('/search', searchSite);

router.get('/contact', listContactMessages);
router.post('/contact', submitContact);

export default router;
