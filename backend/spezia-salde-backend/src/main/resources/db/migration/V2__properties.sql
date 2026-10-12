CREATE TABLE property (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug VARCHAR(80) NOT NULL UNIQUE,
    operation VARCHAR(20) NOT NULL,
    price_amount BIGINT NOT NULL,
    currency VARCHAR(3) NOT NULL,
    property_type VARCHAR(40) NOT NULL,
    neighborhood VARCHAR(80) NOT NULL,
    zone VARCHAR(80) NOT NULL,
    bedrooms INTEGER NOT NULL,
    bathrooms INTEGER NOT NULL,
    area_m2 INTEGER NOT NULL,
    address VARCHAR(160) NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    image_alt VARCHAR(160) NOT NULL,
    description VARCHAR(2000) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT property_operation_check CHECK (operation IN ('venta', 'alquiler')),
    CONSTRAINT property_currency_check CHECK (currency IN ('USD', 'ARS'))
);

INSERT INTO property (
    slug, operation, price_amount, currency, property_type, neighborhood, zone,
    bedrooms, bathrooms, area_m2, address, image_path, image_alt, description
) VALUES
(
    'nueva-cordoba', 'venta', 130000, 'USD', 'Departamento', 'Nueva Córdoba', 'Nueva Córdoba',
    2, 2, 85, 'Bv. Chacabuco 1200', '/images/properties/venta-nueva-cordoba.jpg',
    'Edificio de departamentos en Nueva Córdoba',
    'Departamento en venta en Nueva Córdoba. Tiene 2 dormitorios, 2 baños y 85 m². Queda en Bv. Chacabuco 1200.'
),
(
    'alberdi', 'alquiler', 600000, 'ARS', 'Departamento', 'B° Alberdi', 'B° Alberdi',
    2, 1, 70, 'Av. Colón 445', '/images/properties/alquiler-alberdi.jpg',
    'Living de un departamento en barrio Alberdi',
    'Departamento en alquiler en barrio Alberdi. Tiene 2 dormitorios, 1 baño y 70 m². Queda en Av. Colón 445.'
),
(
    'valle-cercano', 'venta', 160000, 'USD', 'Dúplex', 'B° Valle Cercano', 'B° Valle Cercano',
    3, 2, 120, 'Lote 1 - Manzana 8', '/images/properties/venta-valle.jpg',
    'Dúplex en barrio Valle Cercano',
    'Dúplex en venta en barrio Valle Cercano. Tiene 3 dormitorios, 2 baños y 120 m². Queda en Lote 1 - Manzana 8.'
),
(
    'centro', 'alquiler', 450000, 'ARS', 'Departamento', 'B° Centro', 'Centro',
    1, 1, 50, 'Corrientes 76', '/images/properties/alquiler-centro.jpg',
    'Living de un departamento en el Centro',
    'Departamento en alquiler en el Centro. Tiene 1 dormitorio, 1 baño y 50 m². Queda en Corrientes 76.'
),
(
    'general-paz', 'alquiler', 520000, 'ARS', 'Departamento', 'General Paz', 'B° General Paz',
    2, 2, 75, 'Lima 980', '/images/properties/alquiler-general-paz.jpg',
    'Living de un departamento en General Paz',
    'Departamento en alquiler en General Paz. Tiene 2 dormitorios, 2 baños y 75 m². Queda en Lima 980.'
),
(
    'cerro', 'venta', 210000, 'USD', 'Casa', 'Cerro de las Rosas', 'B° Cerro de las Rosas',
    3, 3, 180, 'José Roque Funes 2300', '/images/properties/venta-cerro.jpg',
    'Casa en Cerro de las Rosas',
    'Casa en venta en Cerro de las Rosas. Tiene 3 dormitorios, 3 baños y 180 m². Queda en José Roque Funes 2300.'
),
(
    'parana', 'alquiler', 380000, 'ARS', 'Departamento', 'Nueva Córdoba', 'Nueva Córdoba',
    1, 1, 45, 'Paraná 320', '/images/properties/alquiler-parana.jpg',
    'Departamento en Nueva Córdoba',
    'Departamento en alquiler en Nueva Córdoba. Tiene 1 dormitorio, 1 baño y 45 m². Queda en Paraná 320.'
),
(
    '9-de-julio', 'venta', 175000, 'USD', 'Departamento', 'B° Alberdi', 'B° Alberdi',
    2, 2, 90, '9 de Julio 1250', '/images/properties/venta-9dejulio.jpg',
    'Departamento en barrio Alberdi',
    'Departamento en venta en barrio Alberdi. Tiene 2 dormitorios, 2 baños y 90 m². Queda en 9 de Julio 1250.'
);
