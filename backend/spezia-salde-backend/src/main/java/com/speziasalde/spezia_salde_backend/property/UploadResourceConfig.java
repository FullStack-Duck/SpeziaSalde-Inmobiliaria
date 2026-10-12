package com.speziasalde.spezia_salde_backend.property;

import java.nio.file.Path;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class UploadResourceConfig implements WebMvcConfigurer {

	private final String directory;

	public UploadResourceConfig(@Value("${spezia.uploads-dir:uploads}") String directory) {
		this.directory = Path.of(directory).toAbsolutePath().normalize().toUri().toString();
	}

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		registry.addResourceHandler("/uploads/**").addResourceLocations(directory);
	}

}
