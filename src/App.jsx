import SidebarNav from './components/SidebarNav';
import MainContent from './components/MainContent';
import ImageColumn from './components/ImageColumn';

const App = () => {
  return (
    // โครงสร้างหลัก Layout A: ใช้ flex และ gap-6 ตามเกณฑ์เป๊ะๆ
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      
      {/* กำหนดความกว้างสูงสุดและจัดให้ Layout ขยับมาตรงกลาง */}
      <div className="w-full max-w-6xl flex gap-6">
        <SidebarNav />
        <MainContent />
        <ImageColumn />
      </div>

    </div>
  );
};

export default App;