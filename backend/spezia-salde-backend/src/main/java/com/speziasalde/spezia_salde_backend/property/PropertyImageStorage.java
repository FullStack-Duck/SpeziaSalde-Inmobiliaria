package com.speziasalde.spezia_salde_backend.property;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Component
public class PropertyImageStorage {

	private static final Set<String> EXTENSIONS = Set.of("jpg", "png", "webp");

	private final Path directory;

	public PropertyImageStorage(@Value("${spezia.uploads-dir:uploads}") String directory) throws IOException {
		this.directory = Path.of(directory).toAbsolutePath().normalize();
		Files.createDirectories(this.directory);
	}

	public String save(MultipartFile file) {
		if (file == null || file.isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Elegí una foto.");
		}
		String extension = extension(file);
		String name = UUID.randomUUID() + "." + extension;
		try (InputStream input = file.getInputStream()) {
			Files.copy(input, directory.resolve(name));
		} catch (IOException exception) {
			throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "No pudimos guardar la foto.");
		}
		return "/uploads/" + name;
	}

	public void deleteIfStored(String publicPath) {
		if (publicPath == null || !publicPath.startsWith("/uploads/")) {
			return;
		}
		String name = publicPath.substring("/uploads/".length());
		if (name.isBlank() || name.contains("..") || name.contains("/") || name.contains("\\")) {
			return;
		}
		try {
			Files.deleteIfExists(directory.resolve(name));
		} catch (IOException exception) {
			throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "No pudimos borrar la foto anterior.");
		}
	}

	private static String extension(MultipartFile file) {
		String filename = file.getOriginalFilename() == null ? "" : file.getOriginalFilename();
		int dot = filename.lastIndexOf('.');
		String extension = dot >= 0 ? filename.substring(dot + 1).toLowerCase(Locale.ROOT) : "";
		if (extension.equals("jpeg")) {
			extension = "jpg";
		}
		String type = file.getContentType() == null ? "" : file.getContentType().toLowerCase(Locale.ROOT);
		boolean typeMatches = (extension.equals("jpg") && type.equals("image/jpeg"))
				|| (extension.equals("png") && type.equals("image/png"))
				|| (extension.equals("webp") && type.equals("image/webp"));
		if (!EXTENSIONS.contains(extension) || !typeMatches) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La foto tiene que ser JPG, PNG o WebP.");
		}
		return extension;
	}

}
