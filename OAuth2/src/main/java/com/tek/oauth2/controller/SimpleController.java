package com.tek.oauth2.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.Map;

@RestController
public class SimpleController {

    @GetMapping("/")
    public ResponseEntity<Void> redirectToHello() {
        return ResponseEntity.status(HttpStatus.FOUND).location(URI.create("/hello")).build();
    }

    @GetMapping("/user-info")
    public Map<String, Object> userInfo(@AuthenticationPrincipal OAuth2User principal) {
        return principal.getAttributes();
    }

    @GetMapping("/hello")
    public String hello() {
        return "hello";
    }

}
