package com.speziasalde.spezia_salde_backend.property;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/propiedades")
public class PropertyController {

	private final PropertyRepository properties;
	private final PropertyService listings;
	private final PropertyImageStorage images;

	public PropertyController(PropertyRepository properties, PropertyService listings, PropertyImageStorage images) {
		this.properties = properties;
		this.listings = listings;
		this.images = images;
	}

	@GetMapping
	public List<PropertyResponses.Summary> list() {
		return properties.findAllByOrderByIdAsc().stream().map(PropertyResponses::summary).toList();
	}

	@GetMapping("/{slug}")
	public PropertyResponses.Detail get(@PathVariable String slug) {
		return listings.find(slug);
	}

	@PostMapping("/imagen")
	public java.util.Map<String, String> upload(@RequestParam("file") MultipartFile file) {
		return java.util.Map.of("image", images.save(file));
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public PropertyResponses.Detail create(@RequestBody PropertyWrite write) {
		return PropertyResponses.detail(listings.create(write));
	}

	@PutMapping("/{slug}")
	public PropertyResponses.Detail update(@PathVariable String slug, @RequestBody PropertyWrite write) {
		return PropertyResponses.detail(listings.update(slug, write));
	}

	@DeleteMapping("/{slug}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void delete(@PathVariable String slug) {
		listings.delete(slug);
	}

}
