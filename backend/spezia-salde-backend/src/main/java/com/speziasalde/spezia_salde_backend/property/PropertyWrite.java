package com.speziasalde.spezia_salde_backend.property;

import java.util.List;

public record PropertyWrite(
		PropertyOperation operation,
		Long priceAmount,
		PropertyCurrency currency,
		String type,
		String neighborhood,
		String zone,
		Integer bedrooms,
		Integer bathrooms,
		Integer areaM2,
		String address,
		String image,
		String imageAlt,
		String description,
		List<String> images) {
}
