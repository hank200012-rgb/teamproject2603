import React from 'react';
import EmployeeDetail from './EmployeeDetail';
import EmployeeAttendance from './EmployeeAttendance';

const EmployeeMain = () => {
    return (
        <div className="max-w-6xl mx-auto p-8 animate-in fade-in duration-700">
            {/* 상단: 사원 정보 (내부에서 useParams로 데이터 호출) */}
            <div className="mb-6">
                <EmployeeDetail />
            </div>

            {/* 하단: 근태 기록 (내부에서 useParams로 데이터 호출) */}
            <div>
                <EmployeeAttendance />
            </div>
        </div>
    );
};

export default EmployeeMain;