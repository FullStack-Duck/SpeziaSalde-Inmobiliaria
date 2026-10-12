package com.speziasalde.spezia_salde_backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;
import com.speziasalde.spezia_salde_backend.auth.AppUserRepository;
import com.speziasalde.spezia_salde_backend.auth.AuthSessionRepository;
import com.speziasalde.spezia_salde_backend.inquiry.InquiryRepository;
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
class InquiryApiTests {

	private static final String ADMIN_EMAIL = "admin@speziasalde.com";
	@Value("${spezia.admin-password}")
	private String adminPassword;
	private static final String VISITOR_EMAIL = "prueba-consulta@speziasalde.test";

	@Autowired
	private MockMvc mvc;

	@Autowired
	private InquiryRepository inquiries;

	@Autowired
	private AppUserRepository users;

	@Autowired
	private AuthSessionRepository sessions;

	@Autowired
	private PlatformTransactionManager transactions;

	@AfterEach
	void cleanup() {
		new TransactionTemplate(transactions).executeWithoutResult(status -> {
			inquiries.deleteByEmail(VISITOR_EMAIL);
			users.findByEmailIgnoreCase(ADMIN_EMAIL).ifPresent(sessions::deleteByUser);
		});
	}

	@Test
	void aVisitorCanSendAContactInquiryAndOnlyAnAdminCanReadIt() throws Exception {
		mvc.perform(get("/api/consultas")).andExpect(status().isUnauthorized());

		mvc.perform(post("/api/consultas")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "source": "contacto",
								  "fullName": "Ana Prueba",
								  "email": "%s",
								  "phone": "3510000000",
								  "topic": "Comprar",
								  "message": "Quiero ver un departamento."
								}
								""".formatted(VISITOR_EMAIL)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.source").value("contacto"))
				.andExpect(jsonPath("$.topic").value("Comprar"));

		String token = login();
		mvc.perform(get("/api/consultas").header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[0].email").value(VISITOR_EMAIL))
				.andExpect(jsonPath("$[0].message").value("Quiero ver un departamento."));
	}

	@Test
	void anInsuranceRequestWithoutAMessageGetsADefaultText() throws Exception {
		mvc.perform(post("/api/consultas")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "source": "seguro",
								  "fullName": "Ana Prueba",
								  "email": "%s",
								  "phone": "3510000000",
								  "topic": "Auto",
								  "message": ""
								}
								""".formatted(VISITOR_EMAIL)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.message").value("Quiere asesoramiento sobre Auto."));
	}

	@Test
	void anAdminCanDeleteAnInquiry() throws Exception {
		MvcResult created = mvc.perform(post("/api/consultas")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "source": "contacto",
								  "fullName": "Ana Prueba",
								  "email": "%s",
								  "phone": "3510000000",
								  "topic": "Comprar",
								  "message": "Quiero ver un departamento."
								}
								""".formatted(VISITOR_EMAIL)))
				.andExpect(status().isCreated())
				.andReturn();
		int id = JsonPath.read(created.getResponse().getContentAsString(), "$.id");

		mvc.perform(delete("/api/consultas/" + id)).andExpect(status().isUnauthorized());

		String token = login();
		mvc.perform(delete("/api/consultas/" + id).header("Authorization", "Bearer " + token))
				.andExpect(status().isNoContent());
		mvc.perform(get("/api/consultas").header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.id == " + id + ")]").isEmpty());
		mvc.perform(delete("/api/consultas/" + id).header("Authorization", "Bearer " + token))
				.andExpect(status().isNotFound());
	}

	private String login() throws Exception {
		MvcResult result = mvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("{\"email\":\"" + ADMIN_EMAIL + "\",\"password\":\"" + adminPassword + "\"}"))
				.andExpect(status().isOk())
				.andReturn();
		return JsonPath.read(result.getResponse().getContentAsString(), "$.token");
	}

}
