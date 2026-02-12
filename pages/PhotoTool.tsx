
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  Camera, 
  Download, 
  Printer, 
  Scissors, 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  X,
  FileDown,
  ArrowRight
} from 'lucide-react';

const PhotoTool: React.FC = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [layoutCopies, setLayoutCopies] = useState<4 | 8>(8);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridCanvasRef = useRef<HTMLCanvasElement>(null);

  const PASSPORT_WIDTH = 350; 
  const PASSPORT_HEIGHT = 450;

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setScale(1);
        setPosition({ x: 0, y: 0 });
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (image && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const img = new Image();
      img.src = image;
      img.onload = () => {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;
        ctx.drawImage(img, (canvas.width / 2 - drawWidth / 2) + position.x, (canvas.height / 2 - drawHeight / 2) + position.y, drawWidth, drawHeight);
        
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(canvas.width * 0.1, canvas.height * 0.1, canvas.width * 0.8, canvas.height * 0.8);
      };
    }
  }, [image, scale, position]);

  const generateGrid = () => {
    if (!canvasRef.current || !gridCanvasRef.current) return;
    setIsProcessing(true);
    
    setTimeout(() => {
      const sourceCanvas = canvasRef.current!;
      const gridCanvas = gridCanvasRef.current!;
      const ctx = gridCanvas.getContext('2d');
      if (!ctx) return;

      gridCanvas.width = 1200;
      gridCanvas.height = 1800;
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, gridCanvas.width, gridCanvas.height);

      const count = layoutCopies;
      const margin = 100;
      const spacing = 50;
      
      const photoW = (gridCanvas.width - (margin * 2) - spacing) / 2;
      const photoH = (photoW * PASSPORT_HEIGHT) / PASSPORT_WIDTH;

      const rows = count === 4 ? 2 : 4;
      const cols = 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.drawImage(sourceCanvas, margin + (c * (photoW + spacing)), margin + (r * (photoH + spacing)), photoW, photoH);
          ctx.strokeStyle = '#ccc';
          ctx.strokeRect(margin + (c * (photoW + spacing)), margin + (r * (photoH + spacing)), photoW, photoH);
        }
      }

      setIsProcessing(false);
      setShowGrid(true);
    }, 800);
  };

  const sendToPrint = () => {
    if (!gridCanvasRef.current) return;
    const dataUrl = gridCanvasRef.current.toDataURL('image/png');
    sessionStorage.setItem('temp_print_photo', dataUrl);
    navigate('/printing');
  };

  const downloadImage = () => {
    if (!gridCanvasRef.current) return;
    const link = document.createElement('a');
    link.download = `Vthori-eMitra-Passport-Print-${Date.now()}.png`;
    link.href = gridCanvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 mb-2">Photo Studio</h1>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">Official Rajasthan passport sizing (3.5x4.5cm) with instant print layouts.</p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl space-y-8">
            {!image ? (
              <label className="border-4 border-dashed border-slate-100 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-50/50 transition-all">
                <Camera size={48} className="text-slate-200 mb-4" />
                <span className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest">Upload Selfie</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
              </label>
            ) : (
              <>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Photo Adjustment</label>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setScale(s => Math.max(0.1, s - 0.1))} className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100"><ZoomOut size={18} /></button>
                    <input type="range" min="0.1" max="3" step="0.05" value={scale} onChange={e => setScale(parseFloat(e.target.value))} className="flex-1 accent-orange-600" />
                    <button onClick={() => setScale(s => Math.min(3, s + 0.1))} className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100"><ZoomIn size={18} /></button>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Sheet Count</label>
                  <div className="flex gap-4">
                    {[4, 8].map(n => (
                      <button 
                        key={n} 
                        onClick={() => setLayoutCopies(n as any)}
                        className={`flex-1 py-3 rounded-xl font-black text-xs tracking-widest transition-all ${layoutCopies === n ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}
                      >
                        {n} COPIES
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={generateGrid}
                  className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-orange-100 hover:bg-orange-700 transition-all flex items-center justify-center gap-3"
                >
                  <Printer size={20} /> Preview Sheet
                </button>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="bg-slate-100 rounded-[3rem] p-12 min-h-[600px] flex items-center justify-center relative border-4 border-white shadow-inner overflow-hidden">
            {!image ? (
              <div className="text-center opacity-20">
                <Layers size={100} className="mx-auto mb-4" />
                <p className="font-black uppercase tracking-widest text-sm">Waiting for upload...</p>
              </div>
            ) : (
              <div className="relative group">
                <canvas 
                  ref={canvasRef} 
                  width={PASSPORT_WIDTH} 
                  height={PASSPORT_HEIGHT}
                  onMouseDown={(e) => { setIsDragging(true); setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y }); }}
                  onMouseMove={(e) => { if (isDragging) setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }); }}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                  className="bg-white shadow-2xl cursor-move border-8 border-white rounded-lg group-active:scale-[0.98]"
                />
                <div className="absolute top-0 right-0 p-4 pointer-events-none opacity-50"><Scissors size={24} /></div>
              </div>
            )}
            
            {showGrid && (
              <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-8">
                <div className="bg-white rounded-[3rem] p-10 max-w-2xl w-full animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                       <h3 className="text-2xl font-black text-slate-900 tracking-tight">Sheet Preview</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{layoutCopies} Photos ready for print</p>
                    </div>
                    <button onClick={() => setShowGrid(false)} className="p-3 bg-slate-50 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors"><X size={24}/></button>
                  </div>
                  <div className="bg-slate-200 p-4 rounded-2xl mb-8 flex justify-center shadow-inner overflow-hidden max-h-[50vh]">
                    <canvas ref={gridCanvasRef} className="h-full w-auto shadow-2xl bg-white border border-slate-300" />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={downloadImage} className="flex-1 bg-slate-100 text-slate-900 py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-slate-200 transition-all">
                      <FileDown size={20} /> Download PNG
                    </button>
                    <button onClick={sendToPrint} className="flex-[2] bg-orange-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] shadow-xl shadow-orange-100 transition-all">
                      Send to Print Shop <ArrowRight size={20}/>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoTool;
