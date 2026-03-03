package com.teamproject.workhub.dto.departmentDto;


import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentRequest {

    @JsonProperty("departName")
    private String departName;

    @JsonProperty("departTel")
    private String departTel;

    @JsonProperty("departMail")
    private String departMail;

    @JsonProperty("departLocation")
    private String departLocation;
}
