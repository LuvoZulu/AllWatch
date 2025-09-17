package com.allwatch.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/")
public class AllWatchController {

    public AllWatchController() {
        System.out.println("Hello from the AllWatchController");
    }

    @GetMapping("/devices")
    public Integer getNumDevices(){
        return 0;
    }
}
