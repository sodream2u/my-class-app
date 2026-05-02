import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';

export default async function Index() {
  const supabase = createServerComponentClient({ cookies });
  const { data: students } = await supabase.from('students').select('*').order('student_no');

  return (
    <main className="max-w-md mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">우리 반 출석부</h1>
      <div className="grid gap-3">
        {students?.map((student) => (
          <Link href={`/student/${student.id}`} key={student.id}>
            <div className="p-4 bg-white rounded-xl shadow-sm border flex justify-between items-center active:scale-95 transition-transform">
              <div>
                <span className="text-sm text-gray-400 mr-2">{student.student_no}</span>
                <span className="font-bold text-lg">{student.name}</span>
              </div>
              <span className="text-blue-500 text-sm">상세보기 &gt;</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}