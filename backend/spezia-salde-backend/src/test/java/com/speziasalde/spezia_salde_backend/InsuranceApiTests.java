package com.speziasalde.spezia_salde_backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;
import com.speziasalde.spezia_salde_backend.auth.AppUserRepository;
import com.speziasalde.spezia_salde_backend.auth.AuthSessionRepository;
import com.speziasalde.spezia_salde_backend.insurance.InsuranceCaseRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;

@SpringBootTest
@AutoConfigureMockMvc
class InsuranceApiTests {

	private static final String ADMIN_EMAIL = "admin@speziasalde.com";
	private static final String VISITOR_EMAIL = "prueba-seguro@speziasalde.test";

	@Value("${spezia.admin-password}")
	private String adminPassword;

	@Autowired
	private MockMvc mvc;

	@Autowired
	private InsuranceCaseRepository cases;

	@Autowired
	private AppUserRepository users;

	@Autowired
	private AuthSessionRepository sessions;

	@Autowired
	private PlatformTransactionManager transactions;

	@AfterEach
	void cleanup() {
		new TransactionTemplate(transactions).executeWithoutResult(status -> {
			cases.findAll().stream()
					.filter(item -> VISITOR_EMAIL.equals(item.getEmail()))
					.toList()
					.forEach(cases::delete);
			users.findByEmailIgnoreCase(ADMIN_EMAIL).ifPresent(sessions::deleteByUser);
		});
	}

	@Test
	void aVisitorCanSendACarQuoteAndOnlyAnAdminCanOpenThePhotos() throws Exception {
		mvc.perform(get("/api/seguros")).andExpect(status().isUnauthorized());

		String dni = upload();
		String body = """
				{
				  "kind": "auto",
				  "fullName": "Ana Prueba",
				  "email": "%s",
				  "phone": "3510000000",
				  "postalCode": "5000",
				  "locality": "Nueva Córdoba",
				  "paymentMethod": "cbu",
				  "files": [
				    { "slot": "dni-frente", "name": "%s" },
				    { "slot": "dni-dorso", "name": "%s" },
				    { "slot": "verde-frente", "name": "%s" },
				    { "slot": "verde-dorso", "name": "%s" },
				    { "slot": "vehiculo", "name": "%s" }
				  ]
				}
				""".formatted(VISITOR_EMAIL, dni, upload(), upload(), upload(), upload());

		mvc.perform(post("/api/seguros").contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.kind").value("auto"))
				.andExpect(jsonPath("$.paymentMethod").value("cbu"))
				.andExpect(jsonPath("$.files.length()").value(5));

		mvc.perform(get("/api/seguros/archivos/" + dni)).andExpect(status().isUnauthorized());

		String token = login();
		mvc.perform(get("/api/seguros").header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[0].locality").value("Nueva Córdoba"));
		mvc.perform(get("/api/seguros/archivos/" + dni).header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(content().contentType(MediaType.IMAGE_JPEG));
	}

	@Test
	void aCarQuoteWithoutTheGreenCardIsRejected() throws Exception {
		String body = """
				{
				  "kind": "moto",
				  "fullName": "Ana Prueba",
				  "email": "%s",
				  "phone": "3510000000",
				  "postalCode": "5000",
				  "locality": "Alberdi",
				  "paymentMethod": "tarjeta",
				  "files": []
				}
				""".formatted(VISITOR_EMAIL);

		mvc.perform(post("/api/seguros").contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.detail").value("Falta el frente del DNI."));
	}

	@Test
	void aVisitorCanSendAClaim() throws Exception {
		String body = """
				{
				  "kind": "siniestro",
				  "fullName": "Ana Prueba",
				  "email": "%s",
				  "phone": "3510000000",
				  "occurredAt": "2026-10-01T13:06",
				  "street": "Av. Colón 445",
				  "narrative": "Me chocaron en el semáforo.",
				  "thirdPhone": "3511111111",
				  "files": [
				    { "slot": "documentos-frente", "name": "%s" },
				    { "slot": "documentos-dorso", "name": "%s" },
				    { "slot": "tercero-dni-frente", "name": "%s" },
				    { "slot": "tercero-dni-dorso", "name": "%s" },
				    { "slot": "tercero-verde-frente", "name": "%s" },
				    { "slot": "tercero-verde-dorso", "name": "%s" },
				    { "slot": "tercero-carnet-frente", "name": "%s" },
				    { "slot": "tercero-carnet-dorso", "name": "%s" },
				    { "slot": "tercero-seguro", "name": "%s" },
				    { "slot": "danos", "name": "%s" },
				    { "slot": "tercero-danos", "name": "%s" }
				  ]
				}
				""".formatted(
				VISITOR_EMAIL,
				upload(),
				upload(),
				upload(),
				upload(),
				upload(),
				upload(),
				upload(),
				upload(),
				upload(),
				upload(),
				upload());

		MvcResult created = mvc.perform(post("/api/seguros").contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.street").value("Av. Colón 445"))
				.andExpect(jsonPath("$.thirdPhone").value("3511111111"))
				.andReturn();
		int id = JsonPath.read(created.getResponse().getContentAsString(), "$.id");

		String token = login();
		mvc.perform(delete("/api/seguros/" + id).header("Authorization", "Bearer " + token))
				.andExpect(status().isNoContent());
		mvc.perform(get("/api/seguros").header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[?(@.email == '" + VISITOR_EMAIL + "')]").isEmpty());
	}

	private String upload() throws Exception {
		MockMultipartFile photo = new MockMultipartFile("archivo", "foto.jpg", "image/jpeg", new byte[] { 1, 2, 3 });
		MvcResult result = mvc.perform(multipart("/api/seguros/archivos").file(photo))
				.andExpect(status().isOk())
				.andReturn();
		return JsonPath.read(result.getResponse().getContentAsString(), "$.name");
	}

	private String login() throws Exception {
		MvcResult result = mvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{"email":"%s","password":"%s"}
								""".formatted(ADMIN_EMAIL, adminPassword)))
				.andExpect(status().isOk())
				.andReturn();
		return JsonPath.read(result.getResponse().getContentAsString(), "$.token");
	}

}
