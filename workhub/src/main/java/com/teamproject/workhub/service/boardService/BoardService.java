package com.teamproject.workhub.service.boardService;

import com.teamproject.workhub.dto.boardDto.BoardRequestDTO;
import com.teamproject.workhub.dto.boardDto.BoardResponseDTO;
import com.teamproject.workhub.dto.boardDto.BoardUpdateDTO;
import com.teamproject.workhub.entity.boardEntity.Board;
import com.teamproject.workhub.entity.boardEntity.Importance;
import com.teamproject.workhub.entity.employeeEntity.Employee;
import com.teamproject.workhub.entity.userEntity.Role;
import com.teamproject.workhub.entity.userEntity.User;
import com.teamproject.workhub.repository.EmployeeRepository.EmployeeRepository;
import com.teamproject.workhub.repository.boardRepository.BoardRepository;
import com.teamproject.workhub.repository.userRepository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BoardService {

    private final BoardRepository boardRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;


    @Transactional
    public void createNotice(BoardRequestDTO dto, Long currentUserId) throws Exception {

        // 1. User 조회
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("사용자 정보를 찾을 수 없습니다."));

        // 2. User의 employeeNo로 Employee 조회
        Employee employee = employeeRepository.findByEmployeeNo(user.getEmployeeNo())
                .orElseThrow(() -> new RuntimeException(
                        "직원 정보를 찾을 수 없습니다. 사번: " + user.getEmployeeNo()));

        // 3. 권한 체크
        if(employee.getRole() != Role.ADMIN) {
            throw new Exception("관리자만 게시글 작성이 가능합니다.");
        }

        // 4. Board 생성
        Board board = Board.builder()
                .employeeId(employee)
                .title(dto.getTitle())
                .content(dto.getContent())
                .importance(dto.getImportance())
                .build();

        boardRepository.save(board);
    }


    // 게시글 전체 조회

    public List<BoardResponseDTO> getAllBoards() {

        List<Board> boards = boardRepository.findAllByOrderByCreatedAtDesc();


        return boards.stream()
                .map(BoardResponseDTO::new)
                .collect(Collectors.toList());


    }

    // 중요도 높은 게시글 5개 리스트

    public List<BoardResponseDTO> getImportanceTopFive() {

        List<Board> boards = boardRepository.findTop5ByImportanceOrderByCreatedAtDesc(Importance.HIGH);

        return boards.stream().map(BoardResponseDTO::new).toList();

    }




    // 게시글 상세 조회
    public BoardResponseDTO getBoardDetail(Long id){
        Board board = boardRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("게시글을 찾을 수 없습니다."));


        BoardResponseDTO dto = new BoardResponseDTO();


        dto.setNoticeId(board.getId());
        dto.setTitle(board.getTitle());
        dto.setContent(board.getContent());
        dto.setImportance(board.getImportance());
        dto.setCreatedAt(board.getCreatedAt());
        dto.setPosition(board.getEmployeeId().getPosition());


            return dto;
    }



    // 게시글 수정

    @Transactional
    public void boardUpdate(Long id, Long currentUserId, BoardUpdateDTO bto) throws Exception {
        // 1. User 및 Employee 권한 조회
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("사용자 정보를 찾을 수 없습니다."));

        Employee employee = employeeRepository.findByEmployeeNo(user.getEmployeeNo())
                .orElseThrow(() -> new RuntimeException("직원 정보를 찾을 수 없습니다. 사번: " + user.getEmployeeNo()));

        // 2. 관리자 권한 체크
        if(employee.getRole() != Role.ADMIN) {
            throw new RuntimeException("관리자만 게시글 수정이 가능합니다.");
        }

        // 3. 게시글 조회 및 수정 (비즈니스 로직)
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("해당 게시글이 없습니다."));

        board.setTitle(bto.getTitle());
        board.setContent(bto.getContent());

        // @Transactional 덕분에 자동 반영됨!
    }



    //  게시글 삭제

    public void deleteBoard(Long id) {
        if(!boardRepository.existsById(id)) {
            throw new EntityNotFoundException("해당 게시글을 찾을 수 없습니다.");
        }


        boardRepository.deleteById(id);
    }



}
