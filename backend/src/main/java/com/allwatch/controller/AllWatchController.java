package com.allwatch.controller;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController()
@RequestMapping("/proto")
public class AllWatchController {

    AllWatchController() {
        System.out.println("AllWatchController started");
    }

    @GetMapping("/connections/num")
    public Integer getConnections(){
        return 0;
    }

}
