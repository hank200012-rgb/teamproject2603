package com.teamproject.workhub.controller.TaskController;

import com.teamproject.workhub.dto.taskDto.TaskCreateRequest;
import com.teamproject.workhub.dto.taskDto.TaskResponseDto;
import com.teamproject.workhub.dto.taskDto.TaskUpdateRequest;
import com.teamproject.workhub.entity.employeeEntity.Employee;
import com.teamproject.workhub.entity.taskEntity.Task;
import com.teamproject.workhub.entity.taskEntity.TaskStatus;
import com.teamproject.workhub.entity.userEntity.Role;
import com.teamproject.workhub.entity.userEntity.User;
import com.teamproject.workhub.repository.EmployeeRepository.EmployeeRepository;
import com.teamproject.workhub.service.taskService.TaskService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/task")
public class TaskController {

    private final TaskService taskService;
    private final EmployeeRepository employeeRepository;

    @GetMapping("/test")
    public String test() {
        return "TaskController OK";
    }

    @GetMapping
    public List<TaskResponseDto> getAllTasks(HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            throw new IllegalArgumentException("로그인이 필요합니다.");
        }

        User loginUser = (User) session.getAttribute("loginUser");
        List<Task> tasks = taskService.getAllTasks();

        if (loginUser.getRole() == Role.USER) {
            Employee loginEmployee = employeeRepository.findByUser(loginUser)
                    .orElseThrow(() -> new IllegalArgumentException("사원 정보를 찾을 수 없습니다."));

            tasks = tasks.stream()
                    .filter(task -> task.getEmployeeId() != null &&
                            task.getEmployeeId().equals(loginEmployee.getId()))
                    .collect(Collectors.toList());
        }

        return tasks.stream()
                .map(task -> {
                    TaskResponseDto dto = TaskResponseDto.from(task);
                    String assigneeName = "미지정";
                    if (task.getEmployeeId() != null) {
                        Employee employee = employeeRepository.findById(task.getEmployeeId()).orElse(null);
                        if (employee != null) assigneeName = employee.getName();
                    }
                    return TaskResponseDto.builder()
                            .id(dto.getId())
                            .employeeId(dto.getEmployeeId())
                            .userId(dto.getUserId())
                            .departNo(dto.getDepartNo())
                            .title(dto.getTitle())
                            .description(dto.getDescription())
                            .assigneeName(assigneeName)
                            .status(dto.getStatus())
                            .priority(dto.getPriority())
                            .dueDate(dto.getDueDate())
                            .createdAt(dto.getCreatedAt())
                            .build();
                })
                .collect(Collectors.toList());
    }

    @GetMapping("/{taskId}")
    public TaskResponseDto getTaskById(@PathVariable Long taskId) {
        Task task = taskService.getTaskById(taskId);
        return TaskResponseDto.from(task);
    }

    @PostMapping
    public Task createTask(@RequestBody TaskCreateRequest request, HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            throw new IllegalArgumentException("로그인이 필요합니다.");
        }

        User loginUser = (User) session.getAttribute("loginUser");

        if (loginUser.getRole() != Role.ADMIN) {
            Employee loginEmployee = employeeRepository.findByUser(loginUser)
                    .orElseThrow(() -> new IllegalArgumentException("사원 정보를 찾을 수 없습니다."));

            // 수정 (2026-02-27): 사원은 본인 employeeId 자동 사용 (프론트 값 무시 - 보안)
            return taskService.createTask(
                    request.getTitle(),
                    request.getDescription(),
                    request.getDueDate(),
                    loginEmployee.getId(),  // 세션에서 직접 가져옴
                    loginUser.getId()
            );
        }

        // 관리자는 프론트에서 선택한 employeeId 사용
        return taskService.createTask(
                request.getTitle(),
                request.getDescription(),
                request.getDueDate(),
                request.getEmployeeId(),
                request.getUserId()
        );
    }

    @PutMapping("/{taskId}")
    public TaskResponseDto updateTask(@PathVariable Long taskId, @RequestBody TaskUpdateRequest request) {
        Task updatedTask = taskService.updateTask(taskId, request);
        return TaskResponseDto.from(updatedTask);
    }

    @DeleteMapping("/{taskId}")
    public ResponseEntity<String> deleteTask(@PathVariable Long taskId, HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            throw new IllegalArgumentException("로그인이 필요합니다.");
        }

        User loginUser = (User) session.getAttribute("loginUser");
        Task task = taskService.getTaskById(taskId);

        if (loginUser.getRole() == Role.USER) {
            Employee loginEmployee = employeeRepository.findByUser(loginUser)
                    .orElseThrow(() -> new IllegalArgumentException("사원 정보를 찾을 수 없습니다."));

            // 수정 (2026-02-27): task.getEmployeeId() null일 때 NullPointerException 방지
            if (task.getEmployeeId() == null || !task.getEmployeeId().equals(loginEmployee.getId())) {
                throw new IllegalArgumentException("본인의 업무만 삭제할 수 있습니다.");
            }
        }

        taskService.deleteTask(taskId);
        return ResponseEntity.ok("업무가 삭제되었습니다.");
    }

    @PatchMapping("/{taskId}/status")
    public ResponseEntity<TaskResponseDto> updateTaskStatus(
            @PathVariable Long taskId,
            @RequestBody Map<String, String> request,
            HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            throw new IllegalArgumentException("로그인이 필요합니다.");
        }

        User loginUser = (User) session.getAttribute("loginUser");
        Task task = taskService.getTaskById(taskId);

        if (loginUser.getRole() == Role.USER) {
            Employee loginEmployee = employeeRepository.findByUser(loginUser)
                    .orElseThrow(() -> new IllegalArgumentException("사원 정보를 찾을 수 없습니다."));

            // 수정 (2026-02-27): task.getEmployeeId() null일 때 NullPointerException 방지
            if (task.getEmployeeId() == null || !task.getEmployeeId().equals(loginEmployee.getId())) {
                throw new IllegalArgumentException("본인의 업무만 상태를 변경할 수 있습니다.");
            }
        }

        String status = request.get("status");
        TaskResponseDto response = taskService.updateTaskStatus(taskId, status);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/my-in-progress")
    public ResponseEntity<List<TaskResponseDto>> getMyInProgressTasks(HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session == null || session.getAttribute("loginUser") == null) {
            throw new IllegalArgumentException("로그인이 필요합니다.");
        }

        User loginUser = (User) session.getAttribute("loginUser");
        Employee loginEmployee = employeeRepository.findByUser(loginUser)
                .orElseThrow(() -> new IllegalArgumentException("사원 정보를 찾을 수 없습니다."));

        List<Task> tasks = taskService.getAllTasks();

        List<TaskResponseDto> myInProgressTasks = tasks.stream()
                .filter(task -> task.getEmployeeId() != null &&
                        task.getEmployeeId().equals(loginEmployee.getId()) &&
                        task.getStatus() == TaskStatus.IN_PROGRESS)
                .limit(5)
                .map(task -> {
                    TaskResponseDto dto = TaskResponseDto.from(task);
                    String assigneeName = "미지정";
                    if (task.getEmployeeId() != null) {
                        Employee employee = employeeRepository.findById(task.getEmployeeId()).orElse(null);
                        if (employee != null) assigneeName = employee.getName();
                    }
                    return TaskResponseDto.builder()
                            .id(dto.getId())
                            .employeeId(dto.getEmployeeId())
                            .userId(dto.getUserId())
                            .departNo(dto.getDepartNo())
                            .title(dto.getTitle())
                            .description(dto.getDescription())
                            .assigneeName(assigneeName)
                            .status(dto.getStatus())
                            .priority(dto.getPriority())
                            .dueDate(dto.getDueDate())
                            .createdAt(dto.getCreatedAt())
                            .build();
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(myInProgressTasks);
    }

    @PutMapping("/{taskId}/assignee")
    public ResponseEntity<TaskResponseDto> updateTaskAssignee(
            @PathVariable Long taskId,
            @RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        TaskResponseDto response = taskService.updateTaskAssignee(taskId, userId);
        return ResponseEntity.ok(response);
    }
}