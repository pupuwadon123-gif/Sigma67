import ContentCard from './ContentCard';

const MainContent = () => {
  return (
    <main className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Corporate Dashboard</h1>
      <ContentCard 
        title="Welcome Back!" 
        description="นี่คือส่วนเนื้อหาหลักที่ใช้ flex-1 ในการยืดขยายพื้นที่ให้กว้างที่สุดเมื่อเทียบกับคอลัมน์ซ้ายและขวา"
      />
      <ContentCard 
        title="Weekly Report" 
        description="การทำงานในสัปดาห์นี้เป็นไปตามเป้าหมาย โค้ดไม่มี Error และ Layout แสดงผลได้ถูกต้อง"
      />
    </main>
  );
};

export default MainContent;