package com.teamproject.workhub.controller.departmentController;

import com.teamproject.workhub.dto.departmentDto.DepartmentRequest;
import com.teamproject.workhub.dto.departmentDto.DepartmentResponse;
import com.teamproject.workhub.service.departmentService.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/departments")
public class DepartmentController {

    private final DepartmentService departmentService;


    // 부서 등록
    @PostMapping("/add")
    public ResponseEntity<Long> create(@RequestBody DepartmentRequest request) {
        System.out.println("request departLocation = " + request.getDepartLocation());
        Long departNo = departmentService.createDepartment(request);
        return ResponseEntity.ok(departNo);
    }


    // 부서 조회

    @GetMapping("/list")
    public ResponseEntity<List<DepartmentResponse>> getAllDepartments() {
        List<DepartmentResponse> list = departmentService.findAllDepartments();
        return ResponseEntity.ok(list);
    }


    // 부서 삭제

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDepartment(@PathVariable Long id){
        departmentService.deleteDepartment(id);
        return ResponseEntity.ok("부서 삭제 완료");
    }




    //부서 수정



}
