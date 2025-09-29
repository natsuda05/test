import logo from './logo.svg';
import './index.css'
import './App.css';

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <header className="bg-white shadow-md rounded p-8">
        <h1 className="text-3xl font-bold mb-4 text-center">สวัสดี React</h1>
        <p className="text-gray-700 text-center">ยินดีต้อนรับเข้าสู่แอฟพลิเคชัน</p>
        <button className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">เริ่มต้น</button>
        
      </header>
    </div>
  );
}

export default App;
