package com.speziasalde.spezia_salde_backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;
import com.speziasalde.spezia_salde_backend.auth.AppUserRepository;
import com.speziasalde.spezia_salde_backend.auth.AuthSessionRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;

@SpringBootTest
@AutoConfigureMockMvc
class AuthApiTests {

	private static final String ADMIN_EMAIL = "admin@speziasalde.com";
	@Value("${spezia.admin-password}")
	private String adminPassword;

	@Autowired
	private MockMvc mvc;

	@Autowired
	private AppUserRepository users;

	@Autowired
	private AuthSessionRepository sessions;

	@Autowired
	private PlatformTransactionManager transactions;

	@AfterEach
	void removeSessions() {
		new TransactionTemplate(transactions).executeWithoutResult(status -> users
				.findByEmailIgnoreCase(ADMIN_EMAIL)
				.ifPresent(sessions::deleteByUser));
	}

	@Test
	void loginReturnsATokenForTheLocalAdmin() throws Exception {
		mvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content(loginBody(adminPassword)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.email").value(ADMIN_EMAIL))
				.andExpect(jsonPath("$.name").value("Administrador"))
				.andExpect(jsonPath("$.token").isString());
	}

	@Test
	void wrongPasswordIsRejected() throws Exception {
		mvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content(loginBody("incorrecta")))
				.andExpect(status().isUnauthorized())
				.andExpect(jsonPath("$.detail").value("Email o contraseña incorrectos"));
	}

	@Test
	void currentUserRequiresTheToken() throws Exception {
		mvc.perform(get("/api/auth/me")).andExpect(status().isUnauthorized());

		MvcResult login = mvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content(loginBody(adminPassword)))
				.andExpect(status().isOk())
				.andReturn();
		String token = JsonPath.read(login.getResponse().getContentAsString(), "$.token");

		mvc.perform(get("/api/auth/me").header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.email").value(ADMIN_EMAIL))
				.andExpect(jsonPath("$.name").value("Administrador"));
	}

	private static String loginBody(String password) {
		return "{\"email\":\"" + ADMIN_EMAIL + "\",\"password\":\"" + password + "\"}";
	}

}
