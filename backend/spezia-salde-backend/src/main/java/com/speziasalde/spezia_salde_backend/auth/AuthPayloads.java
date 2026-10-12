package com.speziasalde.spezia_salde_backend.auth;

public final class AuthPayloads {

	private AuthPayloads() {
	}

	public record LoginRequest(String email, String password) {
	}

	public record LoginResponse(String token, String email, String name) {
	}

	public record CurrentUser(String email, String name) {
	}

}
