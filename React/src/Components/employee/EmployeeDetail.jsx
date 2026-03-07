import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Building2, Briefcase, CalendarDays, Hash } from 'lucide-react';
import api from '../../api/api';

// 내부 정보 행 컴포넌트 (가독성을 위해 분리)
const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 py-4 border-b border-slate-50 last:border-0 group">
        <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
            <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0 text-left">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-0.5">{label}</p>
            <p className="text-sm font-bold text-slate-700 truncate">{value || "-"}</p>
        </div>
    </div>
);

const EmployeeDetail = ({ employeeId }) => {
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // 부모로부터 ID가 넘어왔을 때만 API 호출 실행
        if (!employeeId) return;

        const fetchDetail = async () => {
            setLoading(true);
            try {
                // 백엔드의 @GetMapping("/{id}") 컨트롤러와 통신
                const response = await api.get(`/api/employees/${employeeId}`);
                setEmployee(response.data);
            } catch (error) {
                console.error('사원 상세 정보 조회 실패:', error);
                setEmployee(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
    }, [employeeId]); // 부모가 넘겨준 ID가 바뀔 때마다 다시 실행

    // 로딩 처리
    if (loading) return (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-16 flex flex-col items-center gap-4 mb-8">
            <div className="w-10 h-10 border-4 border-slate-100 border-t-slate-900 rounded-full animate-spin" />
            <p className="text-slate-300 font-black text-[10px] tracking-widest uppercase italic">Loading Employee Profile</p>
        </div>
    );

    // 데이터가 없는 경우 (잘못된 ID 등)
    if (!employee) return null;

    return (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="p-8">
                {/* 상단 헤더 영역 */}
                <div className="flex items-center gap-5 mb-8 pb-8 border-b border-slate-100 text-left">
                    <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center flex-shrink-0 shadow-md">
                        <User className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                                {employee.name}
                            </h2>
                            <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-black tracking-widest flex items-center gap-1.5 shadow-sm">
                                <Hash className="w-3 h-3" /> {employee.employeeNo}
                            </span>
                        </div>
                        <p className="text-slate-400 font-medium text-sm">
                            {employee.departmentName} · {employee.position}
                        </p>
                    </div>
                    <div className="hidden md:flex flex-col items-end ml-auto">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">입사일</span>
                        <span className="text-sm font-black text-slate-900 tabular-nums">{employee.joinDate}</span>
                    </div>
                </div>

                {/* 상세 정보 그리드 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                    <InfoRow icon={Mail}         label="이메일"   value={employee.email} />
                    <InfoRow icon={Phone}        label="전화번호" value={employee.phone} />
                    <InfoRow icon={Building2}    label="부서"     value={employee.departmentName} />
                    <InfoRow icon={Briefcase}    label="직급"     value={employee.position} />
                    <InfoRow icon={CalendarDays} label="입사일"   value={employee.joinDate} />
                    <InfoRow icon={Hash}         label="사원번호" value={employee.employeeNo} />
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetail;