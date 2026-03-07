package com.teamproject.workhub.controller.employeeController;

import com.teamproject.workhub.dto.employeeDto.EmployeeResponseDto;
import com.teamproject.workhub.dto.employeeDto.EmployeeUpdateDto;
import com.teamproject.workhub.dto.userDto.UserResponseDto;
import com.teamproject.workhub.entity.employeeEntity.Employee;
import com.teamproject.workhub.entity.userEntity.User;
import com.teamproject.workhub.repository.EmployeeRepository.EmployeeRepository;
import com.teamproject.workhub.service.employeeService.EmployeeService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import com.teamproject.workhub.dto.userDto.PasswordChangeDto;
import com.teamproject.workhub.service.userService.UserService;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeRepository employeeRepository;
    private final EmployeeService employeeService;
    private final UserService userService;

    // 내 정보 조회
    @GetMapping("/userInfo/me")
    public ResponseEntity<?> getMyInfo(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("로그인이 필요합니다.");
        }
        User loginUser = (User) session.getAttribute("loginUser");

        Employee employee = employeeRepository.findByUser(loginUser)
                .orElseThrow(() -> new RuntimeException("사원 정보를 찾을 수 없습니다."));

        EmployeeResponseDto userInfo = EmployeeResponseDto.from(loginUser, employee);
        return ResponseEntity.ok(userInfo);
    }

    // 내 정보 수정 (email, phone만 수정 가능)
    @Transactional
    @PutMapping("/me/edit")
    public ResponseEntity<String> updateMyInfo(
            @RequestBody EmployeeUpdateDto updateDto,
            HttpServletRequest request) {

        // 세션에서 로그인한 사용자 정보 가져오기
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("로그인이 필요합니다.");
        }
        User loginUser = (User) session.getAttribute("loginUser");

        // 서비스 계층에서 업데이트 처리
        employeeService.updateMyInfo(loginUser, updateDto);

        return ResponseEntity.ok("내 정보가 수정되었습니다.");
    }

    // 비밀번호 변경
    @PutMapping("/password")
    public ResponseEntity<String> changePassword(
            @RequestBody PasswordChangeDto passwordChangeDto,
            HttpServletRequest request) {

        // 세션에서 로그인한 사용자 정보 가져오기
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("로그인이 필요합니다.");
        }
        User loginUser = (User) session.getAttribute("loginUser");

        try {
            // UserService에서 비밀번호 변경 처리
            userService.changePassword(
                    loginUser,
                    passwordChangeDto.getCurrentPassword(),
                    passwordChangeDto.getNewPassword()
            );
            return ResponseEntity.ok("비밀번호가 성공적으로 변경되었습니다.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // 사원 검색
    @GetMapping("/search/position")
    public List<Employee> searchByPosition(@RequestParam String position){
        return employeeService.searchByPosition(position);
    }

    // 특정 사원 상세조회
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponseDto> employeeDetail(@PathVariable Long id) {
        // 반드시 서비스에서 반환한 DTO를 변수에 담아서 응답(ok)에 실어줘야 합니다!
        EmployeeResponseDto responseDto = employeeService.employeeDetail(id);
        return ResponseEntity.ok(responseDto);
    }
}