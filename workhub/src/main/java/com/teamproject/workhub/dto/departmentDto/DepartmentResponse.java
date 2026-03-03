package com.teamproject.workhub.dto.departmentDto;


import com.teamproject.workhub.entity.DepartmentEntity.Department;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentResponse {
    private Long DepartNo;
    private String departName;
    private String departTel;
    private String departMail;
    private String departLocation;


    public DepartmentResponse(Department department) {
        this.DepartNo = department.getDepartNo();
        this.departName = department.getDepartName();
        this.departTel = department.getDepartTel();
        this.departMail = department.getDepartMail();
        this.departLocation = department.getDepartLocation();
        // 매니저가 있을 경우에만 이름을 가져옴

    }
}





