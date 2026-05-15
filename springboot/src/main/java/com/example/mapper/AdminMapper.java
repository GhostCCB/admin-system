package com.example.mapper;

import com.example.entity.Admin;
import org.apache.ibatis.annotations.Param;
import java.util.List;

public interface AdminMapper {
    List<Admin> selectAll();

    List<Admin> selectPage(@Param("offset") int offset, @Param("pageSize") int pageSize);

    int selectCount();
}