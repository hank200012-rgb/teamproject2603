import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, User, Calendar } from "lucide-react";
import api from '../api/api';
import { useAuth } from '../context/Auth';

const BoardList = () => {
    const [boardList, setBoardList] = useState([]);
    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

    const isAdmin = user?.role === 'ADMIN';

    useEffect(() => {
        const fetchBoardList = async () => {
            try {
                const response = await api.get('/api/board/list');
                const data = response.data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                setBoardList(data);
            } catch (e) {
                console.error("게시글 조회 실패:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchBoardList();
    }, []);

    return (
        <div className='mx-auto w-full max-w-4xl px-4 py-8'>
            {/* 상단 네비게이션 및 타이틀 */}
            <div className='mb-6'>
                <Link
                    to="/dashboard1"
                    className='mb-4 inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors'
                >
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    대시보드로 돌아가기
                </Link>
                <div className='flex items-center justify-between'>
                    <h1 className='text-2xl font-bold text-gray-900'>공지사항</h1>
                    {isAdmin && (
                        <Link
                            to="/dashboard1/board/add"
                            className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
                        >
                            글쓰기
                        </Link>
                    )}
                </div>
            </div>

            {/* 카드 컨테이너 */}
            <div className='overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'>
                {/* 리스트 본문 */}
                <div className='p-6'>
                    {loading ? (
                        <div className="py-12 text-center text-sm text-gray-500">로딩 중...</div>
                    ) : boardList.length === 0 ? (
                        <div className="py-12 text-center text-sm text-gray-500">등록된 공지사항이 없습니다.</div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {boardList.map((board) => {
                                const date = new Date(board.createdAt);
                                const dateStr = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;

                                const now = new Date();
                                const diffTime = Math.abs(now.getTime() - date.getTime());
                                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                                const isNew = diffDays <= 3;
                                const isHigh = board.importance === 'HIGH';

                                return (
                                    <Link
                                        key={board.id}
                                        to={`/dashboard1/board/${board.noticeId}`}
                                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="flex flex-col gap-2 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                {isNew && (
                                                    <span className="rounded bg-red-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                                                        NEW
                                                    </span>
                                                )}
                                                <span className={`rounded px-2.5 py-0.5 text-xs font-semibold ${
                                                    isHigh 
                                                        ? 'bg-blue-600 text-white' 
                                                        : 'bg-gray-100 text-gray-700'
                                                }`}>
                                                    {isHigh ? '필독' : '공지'}
                                                </span>
                                                <h3 className="truncate font-semibold text-base text-gray-900">
                                                    {board.title}
                                                </h3>
                                            </div>

                                            {/* 내용 미리보기 */}
                                            <p className="line-clamp-2 text-sm text-gray-600">
                                                {board.content}
                                            </p>

                                            {/* 모바일 화면용 작성자 및 날짜 정보 */}
                                            <div className="mt-1 flex items-center gap-3 text-xs text-gray-500 sm:hidden">
                                                <span className="flex items-center gap-1">
                                                    <User className="h-3 w-3" />
                                                    {board.position || '관리자'}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    {dateStr}
                                                </span>
                                            </div>
                                        </div>

                                        {/* PC 화면용 우측 작성자 및 날짜 정보 */}
                                        <div className="hidden shrink-0 flex-col items-end gap-1 text-sm text-gray-600 sm:flex">
                                            <span className="flex items-center gap-1.5">
                                                <User className="h-3.5 w-3.5" />
                                                {board.position || '관리자'}
                                            </span>
                                            <span className="flex items-center gap-1.5 text-gray-500">
                                                <Calendar className="h-3.5 w-3.5" />
                                                {dateStr}
                                            </span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BoardList;