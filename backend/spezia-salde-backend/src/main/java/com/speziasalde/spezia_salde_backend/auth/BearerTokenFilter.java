package com.speziasalde.spezia_salde_backend.auth;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class BearerTokenFilter extends OncePerRequestFilter {

	private final AuthSessionRepository sessions;

	public BearerTokenFilter(AuthSessionRepository sessions) {
		this.sessions = sessions;
	}

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {
		String header = request.getHeader(HttpHeaders.AUTHORIZATION);
		if (header != null && header.startsWith("Bearer ")) {
			String token = header.substring("Bearer ".length()).trim();
			sessions
					.findByToken(token)
					.filter(session -> session.getExpiresAt().isAfter(Instant.now()))
					.ifPresent(session -> {
						var authentication = new UsernamePasswordAuthenticationToken(
								session.getUser().getEmail(),
								null,
								List.of(new SimpleGrantedAuthority("ROLE_ADMIN")));
						SecurityContextHolder.getContext().setAuthentication(authentication);
					});
		}
		filterChain.doFilter(request, response);
	}

}
