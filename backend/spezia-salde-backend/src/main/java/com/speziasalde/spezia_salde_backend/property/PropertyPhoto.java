package com.speziasalde.spezia_salde_backend.property;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "property_image")
public class PropertyPhoto {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "property_id", nullable = false)
	private Property property;

	@Column(name = "image_path", nullable = false, length = 255)
	private String imagePath;

	@Column(name = "sort_order", nullable = false)
	private int sortOrder;

	protected PropertyPhoto() {
	}

	public PropertyPhoto(Property property, String imagePath, int sortOrder) {
		this.property = property;
		this.imagePath = imagePath;
		this.sortOrder = sortOrder;
	}

	public String getImagePath() {
		return imagePath;
	}

}
