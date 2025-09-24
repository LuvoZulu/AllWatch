package com.allwatch.controller;


import org.springframework.boot.SpringApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/ui")
public class AllWatchUIController {
    AllWatchUIController() {
        System.out.println("AllWatchUIController started");
    }

    @GetMapping("/")
    public String index() {
        System.out.println("AllWatchUIController index");
        return "AllWatchUIController index";
    }

}
