package com.speziasalde.spezia_salde_backend.property;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "property")
public class Property {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false, unique = true, length = 80)
	private String slug;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private PropertyOperation operation;

	@Column(nullable = false)
	private Long priceAmount;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 3)
	private PropertyCurrency currency;

	@Column(name = "property_type", nullable = false, length = 40)
	private String type;

	@Column(nullable = false, length = 80)
	private String neighborhood;

	@Column(nullable = false, length = 80)
	private String zone;

	@Column(nullable = false)
	private Integer bedrooms;

	@Column(nullable = false)
	private Integer bathrooms;

	@Column(nullable = false)
	private Integer areaM2;

	@Column(nullable = false, length = 160)
	private String address;

	@Column(nullable = false, length = 255)
	private String imagePath;

	@Column(nullable = false, length = 160)
	private String imageAlt;

	@Column(nullable = false, length = 2000)
	private String description;

	@OneToMany(mappedBy = "property", cascade = CascadeType.ALL, orphanRemoval = true)
	@OrderBy("sortOrder ASC")
	private List<PropertyPhoto> photos = new ArrayList<>();

	@Column(nullable = false, updatable = false)
	private Instant createdAt;

	protected Property() {
	}

	public Property(String slug, PropertyWrite write) {
		this.slug = slug;
		apply(write);
	}

	public void apply(PropertyWrite write) {
		this.operation = write.operation();
		this.priceAmount = write.priceAmount();
		this.currency = write.currency();
		this.type = write.type();
		this.neighborhood = write.neighborhood();
		this.zone = write.zone();
		this.bedrooms = write.bedrooms();
		this.bathrooms = write.bathrooms();
		this.areaM2 = write.areaM2();
		this.address = write.address();
		this.imagePath = write.image();
		this.imageAlt = write.imageAlt();
		this.description = write.description();
	}

	@PrePersist
	void onCreate() {
		if (createdAt == null) {
			createdAt = Instant.now();
		}
	}

	public Long getId() {
		return id;
	}

	public String getSlug() {
		return slug;
	}

	public PropertyOperation getOperation() {
		return operation;
	}

	public Long getPriceAmount() {
		return priceAmount;
	}

	public PropertyCurrency getCurrency() {
		return currency;
	}

	public String getType() {
		return type;
	}

	public String getNeighborhood() {
		return neighborhood;
	}

	public String getZone() {
		return zone;
	}

	public Integer getBedrooms() {
		return bedrooms;
	}

	public Integer getBathrooms() {
		return bathrooms;
	}

	public Integer getAreaM2() {
		return areaM2;
	}

	public String getAddress() {
		return address;
	}

	public String getImagePath() {
		return imagePath;
	}

	public String getImageAlt() {
		return imageAlt;
	}

	public List<PropertyPhoto> getPhotos() {
		return photos;
	}

	public String getDescription() {
		return description;
	}

}
