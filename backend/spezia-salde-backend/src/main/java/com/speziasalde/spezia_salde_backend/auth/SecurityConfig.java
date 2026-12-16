package com.speziasalde.spezia_salde_backend.auth;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

	@Bean
	PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	UserDetailsService userDetailsService(AppUserRepository users) {
		return email -> users
				.findByEmailIgnoreCase(email)
				.map(user -> User.withUsername(user.getEmail())
						.password(user.getPasswordHash())
						.roles("ADMIN")
						.build())
				.orElseThrow(() -> new UsernameNotFoundException(email));
	}

	@Bean
	FilterRegistrationBean<BearerTokenFilter> bearerTokenRegistration(BearerTokenFilter filter) {
		FilterRegistrationBean<BearerTokenFilter> registration = new FilterRegistrationBean<>(filter);
		registration.setEnabled(false);
		return registration;
	}

	@Bean
	SecurityFilterChain securityFilterChain(HttpSecurity http, BearerTokenFilter bearerToken) throws Exception {
		http.csrf(AbstractHttpConfigurer::disable)
				.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.authorizeHttpRequests(auth -> auth
						.requestMatchers(HttpMethod.GET, "/api/health", "/api/propiedades", "/api/propiedades/**", "/uploads/**")
						.permitAll()
						.requestMatchers(HttpMethod.POST, "/api/auth/login", "/api/consultas", "/api/seguros", "/api/seguros/archivos")
						.permitAll()
						.anyRequest()
						.authenticated())
				.exceptionHandling(errors -> errors.authenticationEntryPoint((request, response, exception) -> {
					response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
					response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
					response.getWriter().write(
							"{\"title\":\"Unauthorized\",\"status\":401,\"detail\":\"Tenés que iniciar sesión\"}");
				}))
				.addFilterBefore(bearerToken, UsernamePasswordAuthenticationFilter.class);
		return http.build();
	}

}
