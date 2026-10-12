package com.speziasalde.spezia_salde_backend.auth;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	private final AuthService auth;

	public AuthController(AuthService auth) {
		this.auth = auth;
	}

	@PostMapping("/login")
	public AuthPayloads.LoginResponse login(@RequestBody AuthPayloads.LoginRequest request) {
		return auth.login(request.email(), request.password());
	}

	@GetMapping("/me")
	public AuthPayloads.CurrentUser me(Authentication authentication) {
		return auth.current(authentication.getName());
	}

}
