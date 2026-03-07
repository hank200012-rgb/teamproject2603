import React, { useState, useEffect } from 'react';
import api from '../../api/api';


const EmployeeDetail = () => {


  const [employeeDetail, setEmployeeDetail] = useState('');


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/api/employees/userInfo/me')
        setEmployeeDetail(response.data);

      } catch (error) {
        console.error("데이터 가져오기 실패: ", error);
      }
    }
    fetchData();
  }, []);


  return (
    <div>
      {employeeDetail && (
        <div>
          <h2>이름: {employeeDetail.name}</h2>
          <p>이메일: {employeeDetail.email}</p>
          <p>전화번호: {employeeDetail.phone}</p>
          <p>부서: {employeeDetail.departmentName}</p>
          <p>직급: {employeeDetail.position}</p>
          <p>입사일: {employeeDetail.joinDate}</p>
          <p>사원번호: {employeeDetail.employeeNo}</p>
        </div>
      )}
    </div>
  )
}

export default EmployeeDetail;
