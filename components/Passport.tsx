import React, { useState, useRef, useEffect } from 'react';
import { Button } from './Button';
import { Download } from 'lucide-react';

export const Passport: React.FC = () => {
  const [name, setName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const generatePassport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dimensions
    const width = 600;
    const height = 400;
    canvas.width = width;
    canvas.height = height;

    // Background - Dreamy Blue/Purple Gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#e0f2fe'); // sky-100
    gradient.addColorStop(0.5, '#dbeafe'); // blue-100
    gradient.addColorStop(1, '#e9d5ff'); // purple-100
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Decorative Stars
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(50, 50, 5, 0, Math.PI * 2);
    ctx.arc(550, 350, 8, 0, Math.PI * 2);
    ctx.fill();

    // Border
    ctx.strokeStyle = '#60a5fa'; // blue-400
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    
    // Inner Border
    ctx.strokeStyle = '#93c5fd'; // blue-300
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    // Header
    ctx.fillStyle = '#1e3a8a'; // blue-900
    ctx.font = 'bold 36px "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('耶耶王国通行证', width / 2, 70);
    
    ctx.fillStyle = '#3b82f6'; // blue-500
    ctx.font = '20px "Noto Sans SC", sans-serif';
    ctx.fillText('YEYE KINGDOM PASSPORT', width / 2, 100);

    // Separator
    ctx.beginPath();
    ctx.moveTo(100, 120);
    ctx.lineTo(width - 100, 120);
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Photo Placeholder (Left)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(50, 150, 140, 180);
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 150, 140, 180);
    
    // --- Draw Cute Samoyed Portrait ---
    const cx = 120;
    const cy = 240;
    
    // Ears
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    ctx.beginPath(); // Left ear
    ctx.moveTo(cx - 30, cy - 40);
    ctx.lineTo(cx - 50, cy - 70);
    ctx.lineTo(cx - 10, cy - 50);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath(); // Right ear
    ctx.moveTo(cx + 30, cy - 40);
    ctx.lineTo(cx + 50, cy - 70);
    ctx.lineTo(cx + 10, cy - 50);
    ctx.fill();
    ctx.stroke();

    // Head Fluff
    ctx.beginPath();
    ctx.arc(cx, cy, 50, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.stroke();

    // Eyes (Happy curves)
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    
    ctx.beginPath(); // Left Eye
    ctx.arc(cx - 20, cy - 10, 8, Math.PI * 0.8, Math.PI * 0.2, true);
    ctx.stroke();
    
    ctx.beginPath(); // Right Eye
    ctx.arc(cx + 20, cy - 10, 8, Math.PI * 0.8, Math.PI * 0.2, true);
    ctx.stroke();

    // Nose
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 10, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Blush
    ctx.fillStyle = 'rgba(244, 114, 182, 0.4)'; // pink-400
    ctx.beginPath();
    ctx.arc(cx - 35, cy, 8, 0, Math.PI * 2);
    ctx.arc(cx + 35, cy, 8, 0, Math.PI * 2);
    ctx.fill();


    // Info Fields (Right)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#4b5563'; // gray-600
    ctx.font = '18px "Noto Sans SC", sans-serif';

    const startX = 220;
    const lineHeight = 40;
    let currentY = 170;

    // ID
    // Use user input or default to date 0304 if empty
    const finalIdNumber = idNumber ? idNumber : '0304'; 
    ctx.fillText(`ID 编号: SYX-${finalIdNumber}`, startX, currentY);
    currentY += lineHeight;

    // Name
    ctx.fillText(`姓名 Name: ${name || '游客小海螺'}`, startX, currentY);
    currentY += lineHeight;

    // Citizenship
    ctx.fillText(`身份 Status: 耶耶守护者 (Guardian)`, startX, currentY);
    currentY += lineHeight;

    // Issue Date - HARDCODED
    ctx.fillText(`签发日期 Date: 2026年3月4日`, startX, currentY);

    // Stamp
    ctx.save();
    ctx.translate(width - 100, height - 100);
    ctx.rotate(-Math.PI / 6);
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)'; // Blue stamp
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 45, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(59, 130, 246, 0.6)';
    ctx.textAlign = 'center';
    ctx.font = 'bold 14px "Noto Sans SC"';
    ctx.fillText('耶耶王国', 0, -10);
    ctx.fillText('OFFICIAL', 0, 10);
    ctx.font = '10px "Noto Sans SC"';
    ctx.fillText('★ ★ ★', 0, 25);
    ctx.restore();

    // Set preview
    setPreviewUrl(canvas.toDataURL('image/png'));
  };

  const handleDownload = () => {
    if (previewUrl) {
      const link = document.createElement('a');
      link.download = `Yeye_Passport_${name || 'Guardian'}.png`;
      link.href = previewUrl;
      link.click();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
        generatePassport();
    }, 500);
    return () => clearTimeout(timer);
  }, [name, idNumber]);

  return (
    <div className="flex flex-col items-center justify-center p-4 w-full max-w-4xl mx-auto animate-fade-in">
      <h2 className="text-3xl font-bold text-white drop-shadow-md mb-6">生成您的专属通行证</h2>
      
      <div className="bg-white/95 p-8 rounded-3xl shadow-xl w-full max-w-xl flex flex-col items-center space-y-6 border-4 border-blue-200">
        <div className="w-full space-y-4">
            <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                    请输入您的名字 (Enter Name)
                </label>
                <input
                    id="username"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="例如：小海螺"
                    className="shadow-sm appearance-none border-2 border-blue-100 rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-blue-400 transition-colors"
                    maxLength={10}
                />
            </div>
            
            <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="userid">
                    请输入您的ID数字 (Enter ID Number)
                </label>
                <div className="flex items-center">
                    <span className="text-blue-500 font-bold mr-2 text-xl font-mono">SYX-</span>
                    <input
                        id="userid"
                        type="text"
                        value={idNumber}
                        onChange={(e) => setIdNumber(e.target.value.replace(/\D/g, '').slice(0, 8))}
                        placeholder="0304"
                        className="shadow-sm appearance-none border-2 border-blue-100 rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-blue-400 transition-colors"
                    />
                </div>
            </div>
        </div>

        {/* Hidden Canvas */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Preview Image */}
        {previewUrl && (
            <div className="border-4 border-white rounded-lg overflow-hidden shadow-2xl transform transition-transform hover:scale-105">
                <img src={previewUrl} alt="Passport Preview" className="w-full h-auto max-w-md" />
            </div>
        )}

        <div className="flex space-x-4 pt-4">
            <Button onClick={handleDownload} className="flex items-center space-x-2 bg-blue-400 hover:bg-blue-500 border-blue-300">
                <Download size={20} />
                <span>下载通行证</span>
            </Button>
        </div>
        
        <p className="text-sm text-gray-400 mt-4 text-center">
            * 欢迎成为耶耶王国的永久居民！
        </p>
      </div>
    </div>
  );
};