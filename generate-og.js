const { createCanvas } = require('canvas');

// Создаём canvas 1200x630
const canvas = createCanvas(1200, 630);
const ctx = canvas.getContext('2d');

// Фон - градиент
const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
gradient.addColorStop(0, '#1a1f28');
gradient.addColorStop(1, '#212733');
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 1200, 630);

// Акцентная линия слева
ctx.fillStyle = '#5ba3d9';
ctx.fillRect(80, 215, 6, 200);

// Логотип - иконка дома
ctx.fillStyle = '#5ba3d9';
ctx.beginPath();
ctx.roundRect(140, 175, 80, 80, 16);
ctx.fill();

// Текст "🏠" в иконке
ctx.fillStyle = '#ffffff';
ctx.font = '40px Arial';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('🏠', 180, 215);

// Заголовок "УралСтрой"
ctx.fillStyle = '#d8dce4';
ctx.font = 'bold 72px Arial';
ctx.textAlign = 'left';
ctx.textBaseline = 'top';
ctx.fillText('УралСтрой', 260, 175);

// Заголовок "Дерево" акцентным цветом
ctx.fillStyle = '#5ba3d9';
ctx.fillText('Дерево', 670, 175);

// Подзаголовок строка 1
ctx.fillStyle = '#7a8494';
ctx.font = '32px Arial';
ctx.fillText('Строим тёплые бани и каркасные дома', 260, 280);

// Подзаголовок строка 2
ctx.fillText('по скандинавским технологиям', 260, 325);

// Локации
ctx.fillStyle = '#5ba3d9';
ctx.font = '24px Arial';
ctx.fillText('Златоуст  •  Челябинская область', 260, 400);

// Сохраняем
const fs = require('fs');
const out = fs.createWriteStream('public/images/og-image.jpg');

canvas.createJPEGStream().pipe(out);
out.on('finish', () => {
  console.log('OG image saved to public/images/og-image.jpg');
});
