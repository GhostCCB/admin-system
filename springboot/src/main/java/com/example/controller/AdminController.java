package com.example.controller;
import com.example.entity.Admin;
import com.example.service.AdminService;
import com.example.common.Result;
import com.github.pagehelper.PageInfo;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/admin")
public class AdminController {
    @Resource
    AdminService adminService;
    @GetMapping("/selectAll")
    public Result selectAll() {
        List<Admin> adminlist = adminService.selectAll();
        return Result.success(adminlist);
    }

    @GetMapping("/selectPage")
    public Result selectPage(@RequestParam Integer pageNum, @RequestParam Integer pageSize) {
        PageInfo<Admin> pageInfo = adminService.selectPage(pageNum, pageSize);
        return Result.success(pageInfo);
    }
}
