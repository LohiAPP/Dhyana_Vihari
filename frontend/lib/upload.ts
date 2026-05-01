import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

/**
 * Saves a File object from a form upload to the public/uploads directory.
 * Returns the relative URL path to the saved file.
 */
export async function uploadFile(file: File, subdirectory: string = 'destinations'): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Define paths
  const uploadDir = join(process.cwd(), 'public', 'uploads', subdirectory);
  const relativePath = join('uploads', subdirectory, `${Date.now()}-${file.name.replace(/\s+/g, '-')}`);
  const absolutePath = join(process.cwd(), 'public', relativePath);

  // Ensure directory exists
  if (!existsSync(uploadDir)) {
    await mkdir(uploadDir, { recursive: true });
  }

  // Write file to disk
  await writeFile(absolutePath, buffer);

  // Return the web-accessible path starting with /
  return `/${relativePath.replace(/\\/g, '/')}`;
}
