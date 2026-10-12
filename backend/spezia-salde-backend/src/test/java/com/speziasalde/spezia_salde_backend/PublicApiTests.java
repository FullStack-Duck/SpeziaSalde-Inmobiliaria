package com.speziasalde.spezia_salde_backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class PublicApiTests {

	@Autowired
	private MockMvc mvc;

	@Test
	void healthReportsDatabaseUp() throws Exception {
		mvc.perform(get("/api/health"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.status").value("UP"))
				.andExpect(jsonPath("$.database").value("UP"));
	}

	@Test
	void listsTheEightSeededPropertiesWithAddressSlugs() throws Exception {
		mvc.perform(get("/api/propiedades"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(8))
				.andExpect(jsonPath("$[0].slug").value("departamento-chacabuco-1200"))
				.andExpect(jsonPath("$[0].operation").value("venta"))
				.andExpect(jsonPath("$[0].currency").value("USD"))
				.andExpect(jsonPath("$[0].priceAmount").value(130000))
				.andExpect(jsonPath("$[0].priceLabel").value("USD 130.000"))
				.andExpect(jsonPath("$[0].neighborhood").value("Nueva Córdoba"))
				.andExpect(jsonPath("$[0].address").value("Bv. Chacabuco 1200"))
				.andExpect(jsonPath("$[1].slug").value("departamento-colon-445"))
				.andExpect(jsonPath("$[1].operation").value("alquiler"))
				.andExpect(jsonPath("$[1].currency").value("ARS"))
				.andExpect(jsonPath("$[1].priceLabel").value("$ 600.000"))
				.andExpect(jsonPath("$[?(@.slug == 'departamento-parana-320')].neighborhood").value("Nueva Córdoba"));
	}

	@Test
	void returnsPropertyDetailByAddressSlug() throws Exception {
		mvc.perform(get("/api/propiedades/departamento-chacabuco-1200"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.title").value("Departamento en Nueva Córdoba"))
				.andExpect(jsonPath("$.priceLabel").value("USD 130.000"))
				.andExpect(jsonPath("$.bedrooms").value(2))
				.andExpect(jsonPath("$.bathrooms").value(2))
				.andExpect(jsonPath("$.areaM2").value(85))
				.andExpect(jsonPath("$.description").value(
						"Departamento en venta en Nueva Córdoba. Tiene 2 dormitorios, 2 baños y 85 m². Queda en Bv. Chacabuco 1200."));
	}

	@Test
	void oldNeighborhoodSlugIsNotFound() throws Exception {
		mvc.perform(get("/api/propiedades/nueva-cordoba"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.detail").value("No encontramos esa propiedad"));
	}

	@Test
	void unknownSlugIsNotFound() throws Exception {
		mvc.perform(get("/api/propiedades/no-existe")).andExpect(status().isNotFound());
	}

}
