import React, { useState, useEffect } from "react"
import { Users, Clock, Loader2 } from "lucide-react"
import api from '../../api/api';


export default function AdminDashboard() {
    const [requests, setRequests] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [todayCount, setTodayCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setIsLoading(true);
                const [empRes, attRes] = await Promise.all([
                    api.get('/api/admin/employees'),
                    api.get('/api/admin/attendance/today-list')
                ]);

                setEmployees(empRes.data || []);
                const todayRecords = attRes.data || [];
                const checkedIn = todayRecords.filter(record => record.checkInTime !== null).length;
                setTodayCount(checkedIn);
                setIsLoading(false);
            } catch (error) {
                console.error("データロード失敗:", error);
                setIsLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const attendanceRate = employees.length > 0 ? Math.round((todayCount / employees.length) * 100) : 0;

    return (
        <div className="flex flex-col gap-6 p-6 bg-white animate-in fade-in duration-500">
            {/* 상단 헤더 */}
            <div className="space-y-1">
                <h1 className="text-2xl font-black tracking-tight text-slate-900">管理者ダッシュボード</h1>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider opacity-60">System Overview</p>
            </div>

            {/* 통계 그리드 섹션 */}
            <div className="grid gap-4 md:grid-cols-2">
                
                {/* [카드 1] 전체 사원 */}
                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-slate-300">
                    <div className="flex items-center justify-between pb-3">
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">全社員</span>
                        <div className="rounded-xl bg-slate-50 p-2 text-slate-400">
                            <Users className="h-4 w-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-black text-slate-900">
                        {isLoading ? <Loader2 className="h-6 w-6 animate-spin text-slate-200" /> : `${employees.length}명`}
                    </div>
                    <p className="text-[11px] text-slate-400 font-bold mt-1">WorkHub登録アカウント</p>
                </div>

                {/* [카드 2] 오늘 출근 - 특수 Border 제거 버전 */}
                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-slate-300">
                    <div className="flex items-center justify-between pb-3">
                        <span className="text-[11px] font-black text-blue-500 uppercase tracking-widest">本日の出勤</span>
                        <div className="rounded-xl bg-blue-50 p-2 text-blue-400">
                            <Clock className="h-4 w-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-black text-slate-900">
                        {isLoading ? <div className="h-9 w-16 animate-pulse rounded bg-slate-100" /> : `${todayCount}명`}
                    </div>
                    <p className="text-[11px] font-black text-blue-600 mt-1">
                        現在の出勤率 {attendanceRate}%
                    </p>
                </div>
            </div>
                
        </div>
    );
}