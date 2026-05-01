import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: (req: Request, file: any, cb: any) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req: Request, file: any, cb: any) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});

const upload = multer({ storage });

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Helper to get full URL for an upload
const getFullUploadUrl = (req: Request, filename: string) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/uploads/${filename}`;
};

// --- DESTINATIONS ---

app.get('/api/destinations', async (req: Request, res: Response) => {
  try {
    const destinations = await prisma.destination.findMany({
      include: {
        categories: true,
        subcategories: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch destinations' });
  }
});

app.get('/api/destinations/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const destination = await prisma.destination.findUnique({
      where: { id },
      include: {
        categories: true,
        subcategories: true,
      },
    });
    if (!destination) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json(destination);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch destination' });
  }
});

app.post('/api/destinations', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, location, description, rating, size, isEvent, eventDate } = req.body;
    const categoryIds = req.body.categories ? JSON.parse(req.body.categories) : [];
    const subcategoryIds = req.body.subcategories ? JSON.parse(req.body.subcategories) : [];

    let imageUrl = '';
    if (req.file) {
      imageUrl = getFullUploadUrl(req, req.file.filename);
    }

    const destination = await prisma.destination.create({
      data: {
        name,
        location,
        description,
        rating: parseFloat(rating) || 4.5,
        size: size || 'small',
        isEvent: isEvent === 'true',
        eventDate: eventDate ? new Date(eventDate) : null,
        image: imageUrl,
        categories: {
          connect: categoryIds.map((id: string) => ({ id }))
        },
        subcategories: {
          connect: subcategoryIds.map((id: string) => ({ id }))
        }
      },
    });

    res.status(201).json({ success: true, data: destination });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create destination' });
  }
});

app.put('/api/destinations/:id', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, location, description, rating, size, isEvent, eventDate } = req.body;
    const categoryIds = req.body.categories ? JSON.parse(req.body.categories) : [];
    const subcategoryIds = req.body.subcategories ? JSON.parse(req.body.subcategories) : [];

    const data: any = {
      name,
      location,
      description,
      rating: parseFloat(rating) || 4.5,
      size: size || 'small',
      isEvent: isEvent === 'true',
      eventDate: eventDate ? new Date(eventDate) : null,
    };

    if (req.file) {
      data.image = getFullUploadUrl(req, req.file.filename);
    }

    const destination = await prisma.destination.update({
      where: { id },
      data: {
        ...data,
        categories: {
          set: categoryIds.map((id: string) => ({ id }))
        },
        subcategories: {
          set: subcategoryIds.map((id: string) => ({ id }))
        }
      },
    });

    res.json({ success: true, data: destination });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update destination' });
  }
});

app.delete('/api/destinations/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.destination.delete({
      where: { id },
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete destination' });
  }
});

// --- CATEGORIES ---

app.get('/api/categories', async (req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        subcategories: true,
        _count: {
          select: { destinations: true }
        }
      },
      orderBy: { name: 'asc' }
    });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

app.post('/api/categories', async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const category = await prisma.category.create({
      data: { name }
    });
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category' });
  }
});

app.put('/api/categories/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const category = await prisma.category.update({
      where: { id },
      data: { name }
    });
    res.json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update category' });
  }
});

app.delete('/api/categories/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.category.delete({
      where: { id }
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

// --- SUBCATEGORIES ---

app.post('/api/subcategories', async (req: Request, res: Response) => {
  try {
    const { name, categoryId } = req.body;
    const subcategory = await prisma.subcategory.create({
      data: { name, categoryId }
    });
    res.status(201).json({ success: true, data: subcategory });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create subcategory' });
  }
});

app.put('/api/subcategories/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const subcategory = await prisma.subcategory.update({
      where: { id },
      data: { name }
    });
    res.json({ success: true, data: subcategory });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update subcategory' });
  }
});

app.delete('/api/subcategories/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.subcategory.delete({
      where: { id }
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete subcategory' });
  }
});

// --- INQUIRIES ---

app.get('/api/inquiries', async (req: Request, res: Response) => {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

app.post('/api/inquiries', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, destination, message } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        phone,
        destination: destination || 'Unspecified',
        message: message || 'No message provided.',
      },
    });
    res.status(201).json({ success: true, data: inquiry });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create inquiry' });
  }
});

// --- VIDEOS ---

app.get('/api/videos', async (req: Request, res: Response) => {
  try {
    const videos = await prisma.video.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
});

app.post('/api/videos', async (req: Request, res: Response) => {
  try {
    const { title, description, youtubeUrl, thumbnail } = req.body;
    const video = await prisma.video.create({
      data: {
        title,
        description,
        youtubeUrl,
        thumbnail
      }
    });
    res.status(201).json({ success: true, data: video });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create video' });
  }
});

app.delete('/api/videos/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.video.delete({
      where: { id }
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete video' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
