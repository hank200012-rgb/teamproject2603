import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Building2, Briefcase, CalendarDays, Hash } from 'lucide-react';
import api from '../../api/api';
import { useParams } from 'react-router-dom';

const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 py-4 border-b border-slate-50 last:border-0 group">
        <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
            <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-0.5">{label}</p>
            <p className="text-sm font-bold text-slate-700 truncate">{value || "-"}</p>
        </div>
    </div>
);

const EmployeeDetail = () => {
    const [employeeDetail, setEmployeeDetail] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get(`/api/employees/${id}`);
                setEmployeeDetail(response.data);
            } catch (error) {
                console.error("데이터 가져오기 실패: ", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden mb-8">
            {loading ? (
                <div className="py-16 flex flex-col items-center gap-4 animate-pulse">
                    <div className="w-10 h-10 border-4 border-slate-100 border-t-slate-900 rounded-full animate-spin" />
                    <p className="text-slate-300 font-black text-[10px] tracking-widest uppercase italic">Loading Profile</p>
                </div>
            ) : employeeDetail ? (
                <div className="p-8">
                    {/* Header */}
                    <div className="flex items-center gap-5 mb-8 pb-8 border-b border-slate-100">
                        <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center flex-shrink-0 shadow-md">
                            <User className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {employeeDetail.name}
                                </h2>
                                <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-black tracking-widest flex items-center gap-1.5 shadow-sm">
                                    <Hash className="w-3 h-3" /> {employeeDetail.employeeNo}
                                </span>
                            </div>
                            <p className="text-slate-400 font-medium text-sm">
                                {employeeDetail.departmentName} · {employeeDetail.position}
                            </p>
                        </div>
                        <div className="hidden md:flex flex-col items-end ml-auto">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">입사일</span>
                            <span className="text-sm font-black text-slate-900 tabular-nums">{employeeDetail.joinDate}</span>
                        </div>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                        <InfoRow icon={Mail}         label="이메일"  value={employeeDetail.email} />
                        <InfoRow icon={Phone}        label="전화번호" value={employeeDetail.phone} />
                        <InfoRow icon={Building2}    label="부서"    value={employeeDetail.departmentName} />
                        <InfoRow icon={Briefcase}    label="직급"    value={employeeDetail.position} />
                        <InfoRow icon={CalendarDays} label="입사일"  value={employeeDetail.joinDate} />
                        <InfoRow icon={Hash}         label="사원번호" value={employeeDetail.employeeNo} />
                    </div>
                </div>
            ) : (
                <div className="py-20 text-center text-slate-300 font-bold italic text-sm">
                    사원 정보를 불러올 수 없습니다.
                </div>
            )}
        </div>
    );
};

export default EmployeeDetail;