CREATE TABLE property_image (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    property_id BIGINT NOT NULL REFERENCES property (id) ON DELETE CASCADE,
    image_path VARCHAR(255) NOT NULL,
    sort_order INTEGER NOT NULL
);

CREATE INDEX property_image_property_idx ON property_image (property_id, sort_order);

INSERT INTO property_image (property_id, image_path, sort_order)
SELECT id, image_path, 0 FROM property;
