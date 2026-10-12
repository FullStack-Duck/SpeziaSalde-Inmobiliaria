package com.speziasalde.spezia_salde_backend.property;

import java.util.List;

public final class PropertyResponses {

	private PropertyResponses() {
	}

	public record Summary(
			Long id,
			String slug,
			PropertyOperation operation,
			long priceAmount,
			PropertyCurrency currency,
			String priceLabel,
			String type,
			String neighborhood,
			String zone,
			int bedrooms,
			int bathrooms,
			int areaM2,
			String address,
			String image,
			String imageAlt) {
	}

	public record Detail(
			Long id,
			String slug,
			String title,
			PropertyOperation operation,
			long priceAmount,
			PropertyCurrency currency,
			String priceLabel,
			String type,
			String neighborhood,
			String zone,
			int bedrooms,
			int bathrooms,
			int areaM2,
			String address,
			String image,
			String imageAlt,
			String description,
			List<String> images) {
	}

	public static Summary summary(Property property) {
		return new Summary(
				property.getId(),
				property.getSlug(),
				property.getOperation(),
				property.getPriceAmount(),
				property.getCurrency(),
				priceLabel(property),
				property.getType(),
				property.getNeighborhood(),
				property.getZone(),
				property.getBedrooms(),
				property.getBathrooms(),
				property.getAreaM2(),
				property.getAddress(),
				property.getImagePath(),
				property.getImageAlt());
	}

	public static Detail detail(Property property) {
		return new Detail(
				property.getId(),
				property.getSlug(),
				property.getType() + " en " + property.getNeighborhood(),
				property.getOperation(),
				property.getPriceAmount(),
				property.getCurrency(),
				priceLabel(property),
				property.getType(),
				property.getNeighborhood(),
				property.getZone(),
				property.getBedrooms(),
				property.getBathrooms(),
				property.getAreaM2(),
				property.getAddress(),
				property.getImagePath(),
				property.getImageAlt(),
				property.getDescription(),
				photos(property));
	}

	private static List<String> photos(Property property) {
		List<String> images = property.getPhotos().stream().map(PropertyPhoto::getImagePath).toList();
		if (images.isEmpty()) {
			return List.of(property.getImagePath());
		}
		return images;
	}

	private static String priceLabel(Property property) {
		String amount = formatThousands(property.getPriceAmount());
		if (property.getCurrency() == PropertyCurrency.USD) {
			return "USD " + amount;
		}
		return "$ " + amount;
	}

	private static String formatThousands(long value) {
		String digits = Long.toString(value);
		StringBuilder formatted = new StringBuilder();
		int length = digits.length();
		for (int index = 0; index < length; index++) {
			if (index > 0 && (length - index) % 3 == 0) {
				formatted.append('.');
			}
			formatted.append(digits.charAt(index));
		}
		return formatted.toString();
	}

}
