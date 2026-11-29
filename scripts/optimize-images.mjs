import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const imageDir = 'src/assets/images';

const files = (await fs.readdir(imageDir))
  .filter(file => /\.(jpg|jpeg)$/i.test(file));

for (const file of files) {
  const input = path.join(imageDir, file);
  const output = path.join(
    imageDir,
    `${path.parse(file).name}.webp`
  );

  const quality = file === 'hero-coffee.jpg' ? 82 : 80;

  await sharp(input)
    .webp({ quality, effort: 6 })
    .toFile(output);

  const stats = await fs.stat(output);

  console.log(
    `${file} -> ${path.basename(output)}: ${Math.round(stats.size / 1024)} KB`
  );
}

console.log('Image conversion completed!');
