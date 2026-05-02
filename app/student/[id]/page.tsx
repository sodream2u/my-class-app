'use client';
import { useState } from 'react';
// ... (Supabase 클라이언트 설정 생략)

export default function StudentDetail({ params }: { params: { id: string } }) {
  const [content, setContent] = useState('');

  const saveRecord = async () => {
    // Supabase에 데이터 저장 로직
    alert('기록이 저장되었습니다.');
    setContent('');
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <header className="mb-6 flex items-center gap-4">
        <button onClick={() => window.history.back()}>←</button>
        <h2 className="text-xl font-bold text-gray-800">윤지후 학생 기록</h2>
      </header>

      {/* 기록 입력 영역 */}
      <div className="bg-white p-4 rounded-2xl shadow-md mb-6">
        <textarea 
          className="w-full h-32 border-none focus:ring-0 text-gray-700 placeholder-gray-300"
          placeholder="오늘의 관찰 내용을 기록하세요..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button 
          onClick={saveRecord}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold mt-2"
        >
          저장하기
        </button>
      </div>

      {/* 이전 기록 리스트 (누가기록) */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-500">이전 기록</h3>
        {/* map 함수를 사용하여 저장된 기록들을 날짜순으로 표시 */}
      </div>
    </div>
  );
}