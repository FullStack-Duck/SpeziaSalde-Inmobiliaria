package com.speziasalde.spezia_salde_backend.property;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PropertyService {

	public static final String DEFAULT_IMAGE = "/images/properties/venta-nueva-cordoba.jpg";
	public static final int MAX_PHOTOS = 8;

	private final PropertyRepository properties;
	private final PropertyImageStorage images;

	public PropertyService(PropertyRepository properties, PropertyImageStorage images) {
		this.properties = properties;
		this.images = images;
	}

	@Transactional(readOnly = true)
	public PropertyResponses.Detail find(String slug) {
		Property property = properties
				.findBySlug(slug)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No encontramos esa propiedad"));
		return PropertyResponses.detail(property);
	}

	@Transactional
	public Property create(PropertyWrite write) {
		PropertyWrite normalized = normalize(write);
		String slug = uniqueSlug(slugify(normalized.type(), normalized.address()));
		Property property = new Property(slug, normalized);
		syncPhotos(property, normalized.images(), List.of());
		return properties.save(property);
	}

	@Transactional
	public void delete(String slug) {
		Property property = properties
				.findBySlug(slug)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No encontramos esa propiedad"));
		List<String> stored = storedPaths(property);
		properties.delete(property);
		stored.forEach(images::deleteIfStored);
	}

	@Transactional
	public Property update(String slug, PropertyWrite write) {
		Property property = properties
				.findBySlug(slug)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No encontramos esa propiedad"));
		List<String> previous = storedPaths(property);
		PropertyWrite normalized = normalize(write);
		property.apply(normalized);
		syncPhotos(property, normalized.images(), previous);
		return property;
	}

	private PropertyWrite normalize(PropertyWrite write) {
		if (write.operation() == null || write.currency() == null) {
			reject("Elegí la operación y la moneda.");
		}
		if (write.priceAmount() == null || write.priceAmount() <= 0) {
			reject("El precio tiene que ser mayor a cero.");
		}
		if (write.bedrooms() == null || write.bedrooms() < 0 || write.bathrooms() == null || write.bathrooms() < 0) {
			reject("Dormitorios y baños no pueden ser negativos.");
		}
		if (write.areaM2() == null || write.areaM2() <= 0) {
			reject("Los metros tienen que ser mayores a cero.");
		}

		String type = required(write.type(), "Completá el tipo.");
		String neighborhood = required(write.neighborhood(), "Completá el barrio.");
		String address = required(write.address(), "Completá la dirección.");
		String zone = blank(write.zone()) ? neighborhood : write.zone().trim();
		List<String> gallery = gallery(write);
		String image = gallery.get(0);
		String imageAlt = blank(write.imageAlt()) ? type + " en " + neighborhood : write.imageAlt().trim();
		String description = blank(write.description())
				? type + " en " + (write.operation() == PropertyOperation.venta ? "venta" : "alquiler") + " en " + neighborhood
						+ ". Tiene " + count(write.bedrooms(), "dormitorio", "dormitorios") + ", "
						+ count(write.bathrooms(), "baño", "baños") + " y " + write.areaM2() + " m². Queda en " + address + "."
				: write.description().trim();

		if (type.length() > 40 || neighborhood.length() > 80 || zone.length() > 80 || address.length() > 160
				|| image.length() > 255 || imageAlt.length() > 160 || description.length() > 2000) {
			reject("Hay un texto demasiado largo.");
		}

		return new PropertyWrite(
				write.operation(),
				write.priceAmount(),
				write.currency(),
				type,
				neighborhood,
				zone,
				write.bedrooms(),
				write.bathrooms(),
				write.areaM2(),
				address,
				image,
				imageAlt,
				description,
				gallery);
	}

	private void syncPhotos(Property property, List<String> paths, List<String> previous) {
		property.getPhotos().clear();
		for (int index = 0; index < paths.size(); index++) {
			property.getPhotos().add(new PropertyPhoto(property, paths.get(index), index));
		}
		for (String oldPath : previous) {
			if (!paths.contains(oldPath)) {
				images.deleteIfStored(oldPath);
			}
		}
	}

	private static List<String> storedPaths(Property property) {
		if (property.getPhotos().isEmpty()) {
			return List.of(property.getImagePath());
		}
		return property.getPhotos().stream().map(PropertyPhoto::getImagePath).toList();
	}

	private static List<String> gallery(PropertyWrite write) {
		if (write.images() == null) {
			return List.of(imagePath(write.image()));
		}
		List<String> paths = new ArrayList<>();
		for (String value : write.images()) {
			if (blank(value)) {
				continue;
			}
			String image = value.trim();
			if (image.length() > 255 || (!image.startsWith("/images/") && !image.startsWith("/uploads/"))) {
				reject("La foto tiene que ser un archivo del sitio.");
			}
			if (!paths.contains(image)) {
				paths.add(image);
			}
		}
		if (paths.isEmpty()) {
			paths.add(DEFAULT_IMAGE);
		}
		if (paths.size() > MAX_PHOTOS) {
			reject("Podés cargar hasta 8 fotos.");
		}
		return List.copyOf(paths);
	}

	static String slugify(String type, String address) {
		String value = Normalizer.normalize(type + " " + address, Normalizer.Form.NFD)
				.replaceAll("\\p{M}", "")
				.toLowerCase(Locale.ROOT)
				.replaceAll("[^a-z0-9]+", "-")
				.replaceAll("(^-|-$)", "");
		if (value.isBlank()) {
			value = "propiedad";
		}
		if (value.length() > 80) {
			value = value.substring(0, 80).replaceAll("-$", "");
		}
		return value;
	}

	private String uniqueSlug(String base) {
		String candidate = base;
		int suffix = 2;
		while (properties.findBySlug(candidate).isPresent()) {
			String extra = "-" + suffix;
			String trimmed = base;
			if (trimmed.length() + extra.length() > 80) {
				trimmed = trimmed.substring(0, 80 - extra.length()).replaceAll("-$", "");
			}
			candidate = trimmed + extra;
			suffix++;
		}
		return candidate;
	}

	private static String required(String value, String message) {
		if (blank(value)) {
			reject(message);
		}
		return value.trim();
	}

	private static String count(int amount, String singular, String plural) {
		return amount + " " + (amount == 1 ? singular : plural);
	}

	private static String imagePath(String value) {
		if (blank(value)) {
			return DEFAULT_IMAGE;
		}
		String image = value.trim();
		if (!image.startsWith("/images/") && !image.startsWith("/uploads/")) {
			reject("La foto tiene que ser un archivo del sitio.");
		}
		return image;
	}

	private static boolean blank(String value) {
		return value == null || value.isBlank();
	}

	private static void reject(String message) {
		throw new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
	}

}
