package com.speziasalde.spezia_salde_backend.auth;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.HexFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

	static final Duration SESSION_TTL = Duration.ofDays(7);
	private static final String INVALID_LOGIN = "Email o contraseña incorrectos";

	private final AppUserRepository users;
	private final AuthSessionRepository sessions;
	private final PasswordEncoder passwords;
	private final SecureRandom random = new SecureRandom();

	public AuthService(AppUserRepository users, AuthSessionRepository sessions, PasswordEncoder passwords) {
		this.users = users;
		this.sessions = sessions;
		this.passwords = passwords;
	}

	@Transactional
	public AuthPayloads.LoginResponse login(String email, String password) {
		if (email == null || email.isBlank() || password == null || password.isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email y contraseña son obligatorios");
		}

		AppUser user = users
				.findByEmailIgnoreCase(email.trim())
				.filter(found -> passwords.matches(password, found.getPasswordHash()))
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, INVALID_LOGIN));

		byte[] bytes = new byte[32];
		random.nextBytes(bytes);
		String token = HexFormat.of().formatHex(bytes);
		AuthSession session = sessions.save(new AuthSession(user, token, Instant.now().plus(SESSION_TTL)));
		return new AuthPayloads.LoginResponse(session.getToken(), user.getEmail(), user.getFullName());
	}

	@Transactional(readOnly = true)
	public AuthPayloads.CurrentUser current(String email) {
		AppUser user = users
				.findByEmailIgnoreCase(email)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Tenés que iniciar sesión"));
		return new AuthPayloads.CurrentUser(user.getEmail(), user.getFullName());
	}

}
