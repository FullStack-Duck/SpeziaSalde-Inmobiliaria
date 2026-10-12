package com.speziasalde.spezia_salde_backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.ArrayList;
import java.util.List;

import com.jayway.jsonpath.JsonPath;
import com.speziasalde.spezia_salde_backend.auth.AppUserRepository;
import com.speziasalde.spezia_salde_backend.auth.AuthSessionRepository;
import com.speziasalde.spezia_salde_backend.property.PropertyImageStorage;
import com.speziasalde.spezia_salde_backend.property.PropertyRepository;
import com.speziasalde.spezia_salde_backend.property.PropertyService;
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
class PropertyWriteApiTests {

	private static final String ADMIN_EMAIL = "admin@speziasalde.com";
	@Value("${spezia.admin-password}")
	private String adminPassword;

	@Autowired
	private MockMvc mvc;

	@Autowired
	private PropertyRepository properties;

	@Autowired
	private AppUserRepository users;

	@Autowired
	private AuthSessionRepository sessions;

	@Autowired
	private PlatformTransactionManager transactions;

	@Autowired
	private PropertyImageStorage images;

	private String createdSlug;
	private final List<String> uploadedImages = new ArrayList<>();

	@AfterEach
	void cleanup() {
		new TransactionTemplate(transactions).executeWithoutResult(status -> {
			if (createdSlug != null) {
				properties.findBySlug(createdSlug).ifPresent(properties::delete);
			}
			users.findByEmailIgnoreCase(ADMIN_EMAIL).ifPresent(sessions::deleteByUser);
		});
		uploadedImages.forEach(images::deleteIfStored);
		uploadedImages.clear();
	}

	@Test
	void creatingAPropertyRequiresTheAdminToken() throws Exception {
		mvc.perform(post("/api/propiedades")
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("José Prueba 7", 99000)))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void adminCanCreateAndUpdateAPropertyWithoutChangingTheSlug() throws Exception {
		String token = login();

		MvcResult created = mvc.perform(post("/api/propiedades")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("José Prueba 7", 99000)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.slug").value("duplex-jose-prueba-7"))
				.andExpect(jsonPath("$.priceLabel").value("USD 99.000"))
				.andExpect(jsonPath("$.image").value(PropertyService.DEFAULT_IMAGE))
				.andExpect(jsonPath("$.description").value(
						"Dúplex en venta en Nueva Córdoba. Tiene 1 dormitorio, 1 baño y 40 m². Queda en José Prueba 7."))
				.andReturn();
		createdSlug = JsonPath.read(created.getResponse().getContentAsString(), "$.slug");

		mvc.perform(put("/api/propiedades/" + createdSlug)
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("José Prueba 8", 120000)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.slug").value("duplex-jose-prueba-7"))
				.andExpect(jsonPath("$.address").value("José Prueba 8"))
				.andExpect(jsonPath("$.priceAmount").value(120000));
	}

	@Test
	void rejectsAPriceOfZero() throws Exception {
		String token = login();
		mvc.perform(post("/api/propiedades")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("José Prueba 7", 0)))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.detail").value("El precio tiene que ser mayor a cero."));
	}

	@Test
	void adminCanDeleteAProperty() throws Exception {
		String token = login();
		MvcResult created = mvc.perform(post("/api/propiedades")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("Calle Borrado 1", 50000)))
				.andExpect(status().isCreated())
				.andReturn();
		createdSlug = JsonPath.read(created.getResponse().getContentAsString(), "$.slug");

		mvc.perform(delete("/api/propiedades/" + createdSlug))
				.andExpect(status().isUnauthorized());
		mvc.perform(delete("/api/propiedades/" + createdSlug).header("Authorization", "Bearer " + token))
				.andExpect(status().isNoContent());
		mvc.perform(get("/api/propiedades/" + createdSlug)).andExpect(status().isNotFound());
		createdSlug = null;
	}

	@Test
	void adminCanUploadAPhotoAndUseItOnAProperty() throws Exception {
		MockMultipartFile photo = new MockMultipartFile("file", "foto.jpg", "image/jpeg", new byte[] { 1, 2, 3 });
		mvc.perform(multipart("/api/propiedades/imagen").file(photo)).andExpect(status().isUnauthorized());

		String token = login();
		MvcResult uploaded = mvc.perform(multipart("/api/propiedades/imagen").file(photo).header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.image").isString())
				.andReturn();
		String uploadedImage = JsonPath.read(uploaded.getResponse().getContentAsString(), "$.image");
		uploadedImages.add(uploadedImage);

		mvc.perform(get(uploadedImage)).andExpect(status().isOk());
		mvc.perform(multipart("/api/propiedades/imagen")
						.file(new MockMultipartFile("file", "notas.txt", "text/plain", new byte[] { 1 }))
						.header("Authorization", "Bearer " + token))
				.andExpect(status().isBadRequest());

		MvcResult created = mvc.perform(post("/api/propiedades")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("Calle Foto 3", 77000).replace("\"image\": \"\"", "\"image\": \"" + uploadedImage + "\"")))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.image").value(uploadedImage))
				.andExpect(jsonPath("$.images[0]").value(uploadedImage))
				.andReturn();
		createdSlug = JsonPath.read(created.getResponse().getContentAsString(), "$.slug");
	}

	@Test
	void adminCanKeepSeveralPhotosAndDropOne() throws Exception {
		String token = login();
		String first = upload(token, "una.jpg");
		String second = upload(token, "otra.jpg");

		String tooMany = body("Calle Galeria 9", 88000).replace(
				"\"image\": \"\"",
				"\"images\": [\"/images/1.jpg\", \"/images/2.jpg\", \"/images/3.jpg\", \"/images/4.jpg\", \"/images/5.jpg\", \"/images/6.jpg\", \"/images/7.jpg\", \"/images/8.jpg\", \"/images/9.jpg\"]");
		mvc.perform(post("/api/propiedades")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(tooMany))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.detail").value("Podés cargar hasta 8 fotos."));

		MvcResult created = mvc.perform(post("/api/propiedades")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("Calle Galeria 9", 88000).replace(
								"\"image\": \"\"",
								"\"image\": \"" + first + "\", \"images\": [\"" + first + "\", \"" + second + "\"]")))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.image").value(first))
				.andExpect(jsonPath("$.images[0]").value(first))
				.andExpect(jsonPath("$.images[1]").value(second))
				.andReturn();
		createdSlug = JsonPath.read(created.getResponse().getContentAsString(), "$.slug");

		mvc.perform(put("/api/propiedades/" + createdSlug)
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("Calle Galeria 9", 88000).replace(
								"\"image\": \"\"",
								"\"image\": \"" + second + "\", \"images\": [\"" + second + "\"]")))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.images.length()").value(1))
				.andExpect(jsonPath("$.image").value(second));
		mvc.perform(get(first)).andExpect(status().isNotFound());
		mvc.perform(get(second)).andExpect(status().isOk());
	}

	private String upload(String token, String filename) throws Exception {
		MockMultipartFile photo = new MockMultipartFile("file", filename, "image/jpeg", new byte[] { 1, 2, 3 });
		MvcResult uploaded = mvc.perform(multipart("/api/propiedades/imagen").file(photo).header("Authorization", "Bearer " + token))
				.andExpect(status().isOk())
				.andReturn();
		String path = JsonPath.read(uploaded.getResponse().getContentAsString(), "$.image");
		uploadedImages.add(path);
		return path;
	}

	@Test
	void updatingAnUnknownSlugIsNotFound() throws Exception {
		String token = login();
		mvc.perform(put("/api/propiedades/no-existe")
						.header("Authorization", "Bearer " + token)
						.contentType(MediaType.APPLICATION_JSON)
						.content(body("José Prueba 7", 99000)))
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

	private static String body(String address, long price) {
		return """
				{
				  "operation": "venta",
				  "priceAmount": %d,
				  "currency": "USD",
				  "type": "Dúplex",
				  "neighborhood": "Nueva Córdoba",
				  "zone": "",
				  "bedrooms": 1,
				  "bathrooms": 1,
				  "areaM2": 40,
				  "address": "%s",
				  "image": "",
				  "imageAlt": "",
				  "description": ""
				}
				""".formatted(price, address);
	}

}
