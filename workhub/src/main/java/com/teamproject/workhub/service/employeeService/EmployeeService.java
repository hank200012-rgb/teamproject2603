package com.teamproject.workhub.service.employeeService;

import com.teamproject.workhub.dto.employeeDto.EmployeeResponseDto;
import com.teamproject.workhub.dto.employeeDto.EmployeeUpdateDto;
import com.teamproject.workhub.entity.employeeEntity.Employee;
import com.teamproject.workhub.entity.userEntity.User;
import com.teamproject.workhub.repository.EmployeeRepository.EmployeeRepository;
import com.teamproject.workhub.repository.userRepository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;



    // 내 정보 수정
    @Transactional
    public void updateMyInfo(User loginUser, EmployeeUpdateDto updateDto) {
        // 로그인한 User로 Employee 조회
        Employee employee = employeeRepository.findByUser(loginUser)
                .orElseThrow(() -> new RuntimeException("사원 정보를 찾을 수 없습니다."));

        // Employee 엔티티의 updateMyInfo 메서드 호출
        employee.updateMyInfo(updateDto.getEmail(), updateDto.getPhone());

        // @Transactional 덕분에 자동으로 save() 호출됨 (Dirty Checking)
    }


    // 직급으로 사원 검색
    public List<Employee> searchByPosition(String position){
        if(position == null || position.trim().isEmpty()){
            return employeeRepository.findAll();
        }

        return employeeRepository.findByPositionContainingIgnoreCase(position.trim());
    }


    // 특정 사원 조회

    @Transactional(readOnly = true)
    public EmployeeResponseDto employeeDetail(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("사원(ID: " + id + ")을 찾을 수 없습니다."));

        // User가 혹시라도 null일 경우를 대비한 체크
        if (employee.getUser() == null) {
            throw new IllegalStateException("해당 사원의 계정 정보(User)가 존재하지 않습니다.");
        }

        return EmployeeResponseDto.from(employee.getUser(), employee);
    }


}