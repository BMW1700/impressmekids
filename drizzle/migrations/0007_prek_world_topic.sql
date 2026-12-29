ALTER TABLE public.prek_worlds ADD COLUMN IF NOT EXISTS topic TEXT;
COMMENT ON COLUMN public.prek_worlds.topic IS 'Learning topic; groups levels on the student map and prefixes level names (see src/lib/preKLevelMap.ts).';

UPDATE public.prek_worlds AS w SET topic = t.topic
FROM (VALUES
  (13,'Body Parts'),(44,'Body Parts'),(50,'Body Parts'),(54,'Body Parts'),
  (49,'Colors'),
  (17,'Shapes'),(21,'Shapes'),
  (19,'Animals'),(22,'Animals'),(23,'Animals'),(28,'Animals'),(56,'Animals'),
  (32,'Food and Drinks'),(46,'Food and Drinks'),(53,'Food and Drinks'),(102,'Food and Drinks'),(103,'Food and Drinks'),(104,'Food and Drinks'),
  (30,'Clothing'),(33,'Clothing'),(34,'Clothing'),(38,'Clothing'),
  (11,'Around the House'),(18,'Around the House'),(29,'Around the House'),(36,'Around the House'),
  (31,'Community Helpers'),
  (43,'Action Words'),(58,'Action Words'),(59,'Action Words'),(60,'Action Words'),(101,'Action Words'),
  (15,'Weather and Nature'),(37,'Weather and Nature'),(39,'Weather and Nature'),(48,'Weather and Nature'),
  (35,'Vehicles'),(55,'Vehicles'),(105,'Vehicles'),(106,'Vehicles'),
  (25,'Feelings')
) AS t(world_number, topic)
WHERE w.world_number = t.world_number AND w.topic IS NULL;