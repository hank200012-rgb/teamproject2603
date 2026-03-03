package com.teamproject.workhub.service.departmentService;


import com.teamproject.workhub.dto.departmentDto.DepartmentRequest;
import com.teamproject.workhub.dto.departmentDto.DepartmentResponse;
import com.teamproject.workhub.entity.DepartmentEntity.Department;
import com.teamproject.workhub.repository.departmentRepository.DepartmentRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;


    @Transactional
    public Long createDepartment(DepartmentRequest request) {
        // 빌더 패턴을 사용하여 DTO -> Entity 변환
        Department department = Department.builder()
                .departName(request.getDepartName())
                .departTel(request.getDepartTel())
                .departMail(request.getDepartMail())
                .departLocation(request.getDepartLocation())
                // 초기 생성 시 부서장은 null일 수 있으므로 제외하거나 로직 추가 가능
                .build();

        Department savedDepartment = departmentRepository.save(department);
        return savedDepartment.getDepartNo();
    }


    @Transactional(readOnly = true)
    public List<DepartmentResponse> findAllDepartments() {
        return departmentRepository.findAll().stream()
                .map(DepartmentResponse::new) // Entity를 DTO로 변환
                .collect(Collectors.toList());
    }



    // 삭제 기능
    public void deleteDepartment(Long id) {
        if(!departmentRepository.existsById(id)){
            throw new EntityNotFoundException("해당 부서를 찾을 수 없습니다.");
        }

        departmentRepository.deleteById(id);
    }





}
