-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: portfolio
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `fotos`
--

DROP TABLE IF EXISTS `fotos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fotos` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `materia` varchar(40) NOT NULL,
  `bimestre` tinyint NOT NULL,
  `titulo` varchar(120) NOT NULL DEFAULT '',
  `descricao` text NOT NULL,
  `arquivo` varchar(100) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fotos`
--

LOCK TABLES `fotos` WRITE;
/*!40000 ALTER TABLE `fotos` DISABLE KEYS */;
INSERT INTO `fotos` VALUES ('08c64953-0e27-48fc-8bf3-2e2ef7081cb2','matematica',1,'','','20b96126-2aa2-44ce-adbe-cc703a22a14e.jpg','2026-11-29 22:03:25','2026-11-29 22:03:25'),('09dcc336-1e00-4a11-8cc4-1b3b179500ad','matematica',1,'','','a9a57d39-e092-4fd7-82f0-db4addda05af.jpg','2026-11-29 22:03:05','2026-11-29 22:03:05'),('0c274a89-37dc-4414-89ee-6f2a437f61f7','linguagens',1,'','','88a75725-d964-496f-8a04-13070f0e714d.jpg','2026-11-29 22:16:07','2026-11-29 22:16:07'),('0c6d8923-0a4b-41eb-b34e-04281cecb555','linguagens',1,'','','7829674e-68ba-4336-86dc-2892cea7222f.jpg','2026-11-29 22:16:07','2026-11-29 22:16:07'),('0f81f626-b2b0-46e6-ba85-dabb5368cc7d','matematica',1,'','','d36f9fa7-5943-42a8-9940-cf903c2d794c.jpg','2026-11-29 22:02:50','2026-11-29 22:02:50'),('0fcf44e0-638d-4075-8139-1812fb75e080','matematica',4,'','','956dcbc2-9772-4a2f-a180-3467d6705478.jpg','2026-11-29 22:07:29','2026-11-29 22:07:29'),('14ae9147-d5a3-4b11-8709-85d4d7d1abf6','matematica',1,'','','9bc591ba-9d8b-485e-a19f-45986ed5794e.jpg','2026-11-29 22:03:42','2026-11-29 22:03:42'),('1d818190-2203-44e6-9499-a19d2867a653','ciencias-da-natureza',3,'','','27ad4057-c0ce-4d29-a4d5-55ccdaa65fd8.jpg','2026-11-29 22:12:01','2026-11-29 22:12:01'),('208a8512-ba76-4b35-969d-616c41ede58b','matematica',3,'','','db8aca13-c91d-4423-be08-6de456bea78f.jpg','2026-11-29 22:06:13','2026-11-29 22:06:13'),('2159efc1-4cf9-4337-bf18-3b05276bc1b1','matematica',4,'','','f4e6d1c3-25df-42c0-a483-f3007d90fc0c.jpg','2026-11-29 22:07:28','2026-11-29 22:07:28'),('260c663d-3c2e-4077-b46f-3c5aff2a4df8','matematica',2,'','','6ddcc4ae-a710-4735-bbb9-2dcf89ca1b44.jpg','2026-11-29 22:05:12','2026-11-29 22:05:12'),('309ad413-2a7b-495c-8f98-bfca2a3557d1','ciencias-da-natureza',2,'','','0ae606fe-6aa0-451c-b912-1a05d79bb221.jpg','2026-11-29 22:11:33','2026-11-29 22:11:33'),('33a3b004-90bb-48b0-a762-4c597a68c5ac','linguagens',3,'','','56dcd162-460b-4660-8201-d01d77dca93d.jpg','2026-11-29 22:17:02','2026-11-29 22:17:02'),('346fc023-e774-45fa-b12a-143858816cc8','ciencias-humanas',2,'','','e2c0ac2a-e6a5-4e11-a51f-a7ae02ca19e1.jpg','2026-11-29 22:14:40','2026-11-29 22:14:40'),('399a80c3-dcbf-4415-952d-db0fba68d6c4','linguagens',2,'','','18f16f34-edca-4b81-82d6-15a0226c5bf2.jpg','2026-11-29 22:16:30','2026-11-29 22:16:30'),('3c5e8e3e-7323-49cf-b4c7-6739ad91d8cb','ciencias-da-natureza',2,'','','ec540e52-05ba-423b-bccd-b81002b86e0f.jpg','2026-11-29 22:11:33','2026-11-29 22:11:33'),('3c72489a-7ba2-4319-a4af-7e2f35032987','ciencias-da-natureza',2,'','','609f13d5-1fa3-4a46-ac92-28ad727e5879.jpg','2026-11-29 22:11:33','2026-11-29 22:11:33'),('45ead65b-cd29-46bb-8874-0a237ed538f5','ciencias-da-natureza',4,'','','a584d1ab-f74c-412b-a3ac-769bd754a5e7.jpg','2026-11-29 22:12:45','2026-11-29 22:12:45'),('48b6e4d8-3a7e-4b71-a3f9-2b046d2f6f0e','ciencias-da-natureza',1,'','','978fbf40-dec6-4acc-b42e-a8e6a60c700f.jpg','2026-11-29 22:10:37','2026-11-29 22:10:37'),('5162b185-1671-4589-90fc-0566ed54abf9','ciencias-da-natureza',4,'','','2b2bc6e1-eb9c-41fd-ab06-d1904ee40d6e.jpg','2026-11-29 22:12:44','2026-11-29 22:12:44'),('58d68498-e7bd-4099-91ea-20a20bc244b4','matematica',2,'','','a3ae6ebe-752f-4e8e-bc0b-2f190ad1116a.jpg','2026-11-29 22:04:23','2026-11-29 22:04:23'),('5f2257e8-f736-414d-9b9f-e54d3f42f17f','ciencias-humanas',1,'','','81f00903-a1f2-4bbd-8809-ca8920dc2465.jpg','2026-11-29 22:14:14','2026-11-29 22:14:14'),('67304f09-fb7d-4cb2-97dd-3d69699a9517','ciencias-da-natureza',2,'','','4e9420a0-0a15-4a94-8b73-54bcc11a302f.jpg','2026-11-29 22:11:33','2026-11-29 22:11:33'),('6cb22c03-1c9a-4a96-8980-c918929625eb','linguagens',2,'','','87581143-fa3a-4ed6-ba8d-c733e10f3f77.jpg','2026-11-29 22:16:43','2026-11-29 22:16:43'),('6d463718-4f0d-49f3-94e7-3722425ede9c','matematica',1,'','','acffa7c3-e86c-439f-bf04-48ef28135b8f.jpg','2026-11-29 22:03:37','2026-11-29 22:03:37'),('6e0f0abf-214f-4287-ba86-6607da3ea87f','matematica',2,'','','52ea6409-7d59-495c-b27e-1d30d7199c3d.jpg','2026-11-29 22:04:30','2026-11-29 22:04:30'),('7501da90-29d3-4ccc-b7fd-b493618c71f1','matematica',3,'','','24a267d0-ce48-43ae-866e-f38b93b1af33.jpg','2026-11-29 22:05:56','2026-11-29 22:05:56'),('751648d1-4ad0-4cb5-90cb-a3e821838133','linguagens',3,'','','f3cf4ad8-4d98-4381-aabf-936bad23f278.jpg','2026-11-29 22:17:22','2026-11-29 22:17:22'),('77836e5b-3c4a-4e08-9e99-e6434eed4c8e','ciencias-humanas',2,'','','1664ceb9-2b71-4c0a-b97b-6bd169502fbe.jpg','2026-11-29 22:14:40','2026-11-29 22:14:40'),('7ca05d78-b649-44c5-83e1-254df80e6e67','ciencias-humanas',4,'','','881b9be6-2c7b-42aa-ba8f-71e5be8bee78.jpg','2026-11-29 22:15:25','2026-11-29 22:15:25'),('8046067d-c317-4341-a912-17925d7c7ffc','ciencias-da-natureza',3,'','','ee1e98ec-f3fb-423b-b9e8-ea43c41f1592.jpg','2026-11-29 22:12:01','2026-11-29 22:12:01'),('87328b79-5457-4fad-abe1-8cbe9ffa7995','ciencias-humanas',2,'','','329a869e-a739-4cbf-958a-ab4b725a8be5.jpg','2026-11-29 22:14:39','2026-11-29 22:14:39'),('900c6940-5a84-4090-bdaf-efaf8854a25c','ciencias-humanas',3,'','','34177815-b3b6-4c61-903d-874074cae66e.jpg','2026-11-29 22:15:07','2026-11-29 22:15:07'),('90e6c1b3-3e9e-4947-a969-19a5185b5825','matematica',4,'','','9520048a-153e-4b7f-bebe-d560ffad9a8c.jpg','2026-11-29 22:07:28','2026-11-29 22:07:28'),('9136a61d-6d20-4b65-bd97-74670e096585','ciencias-humanas',2,'','','0589cc34-9198-4c42-91a6-dbdc54d6472a.jpg','2026-11-29 22:14:40','2026-11-29 22:14:40'),('9291fa24-60a7-4b24-9ac0-c2fd076c7340','linguagens',1,'','','2136a784-7cb5-4549-b367-f155e7fe7ef7.jpg','2026-11-29 22:16:07','2026-11-29 22:16:07'),('939d7c50-42c0-4024-ad36-9758cc475e49','matematica',2,'','','52d350e1-2460-4049-bf0e-257f8eef57b1.jpg','2026-11-29 22:05:03','2026-11-29 22:05:03'),('981e638a-10cd-4129-a4ee-48b9aa85542a','matematica',2,'','','86124a8e-3fa0-431d-80cf-c392d7810abc.jpg','2026-11-29 22:04:48','2026-11-29 22:04:48'),('9ed74028-b89a-4f27-a199-089e628ad5ec','ciencias-humanas',3,'','','cac25ecc-a1c9-4b1d-bf7a-96ae4ed5b14f.jpg','2026-11-29 22:15:07','2026-11-29 22:15:07'),('9f261009-451b-4178-995e-12de26d5c8c1','ciencias-humanas',3,'','','8f4497d4-cf11-47ae-a11e-2caa5ceda63a.jpg','2026-11-29 22:15:07','2026-11-29 22:15:07'),('a6548170-6a28-4008-a0e7-99edbb26eedc','ciencias-humanas',3,'','','42f3879c-6260-4039-a969-08418307cc62.jpg','2026-11-29 22:15:07','2026-11-29 22:15:07'),('aa0450f3-6b5d-48ce-8d2b-93ce8403bd79','matematica',4,'','','fed13e1b-ba0e-46ba-91e0-6e8500ab09eb.jpg','2026-11-29 22:07:29','2026-11-29 22:07:29'),('b06989de-4702-4a52-bc81-81dfcdc41ac8','matematica',4,'','','b57586ae-6894-4d0f-b715-6adb3b76f94d.jpg','2026-11-29 22:07:29','2026-11-29 22:07:29'),('b4493819-0e74-4447-a6ad-eec73335cf42','ciencias-humanas',1,'','','8fbffde0-2b0c-4b8a-8ade-ff5830f5e66b.jpg','2026-11-29 22:14:15','2026-11-29 22:14:15'),('b937154b-3770-48b6-982a-79b6e49b25fe','matematica',1,'','','30e59b89-8709-45ee-9616-5345198d0146.jpg','2026-11-29 22:03:12','2026-11-29 22:03:12'),('bc0f87fb-6389-4f9d-80d6-3d2af11fb028','ciencias-da-natureza',1,'','','304751f2-f88b-4fd0-a280-ec037a3e7874.jpg','2026-11-29 22:10:37','2026-11-29 22:10:37'),('c4973047-9220-4902-b86b-67916c824404','matematica',3,'','','12df875f-a5d4-474c-95ca-1972ab3fe5cf.jpg','2026-11-29 22:06:24','2026-11-29 22:06:24'),('cd664d3d-bff1-47a8-be05-049c66b1111c','ciencias-humanas',2,'','','ad912c96-4b89-4bfd-92b1-01bcc1e3e4f5.jpg','2026-11-29 22:14:40','2026-11-29 22:14:40'),('d68f55b6-44ed-4f63-b6f1-a1bfc9530b31','matematica',3,'','','7a5581fa-9d46-454f-9723-ef6c6720be18.jpg','2026-11-29 22:06:01','2026-11-29 22:06:01'),('d82f100f-3c2a-45cc-96ea-091cdd584712','matematica',1,'','','ee17e10a-372a-4ef3-b4a3-b702330b13a5.jpg','2026-11-29 22:02:57','2026-11-29 22:02:57'),('e2f12b0f-5d0f-453c-9c94-19ba82d24a14','linguagens',2,'','','36311bf2-3a18-4d43-b62a-bca2bdd30f00.jpg','2026-11-29 22:16:44','2026-11-29 22:16:44'),('e4f2c593-5bac-49bb-9636-2af70931aa19','linguagens',3,'','','582caff9-e493-4dc6-a443-302fd6e8a56a.jpg','2026-11-29 22:17:22','2026-11-29 22:17:22'),('e5cdc233-8e6d-4111-9b9f-78b150c96cc7','ciencias-humanas',4,'','','dcb49292-9fb7-4929-9291-07dde86af04d.jpg','2026-11-29 22:15:26','2026-11-29 22:15:26'),('e70da914-a321-47db-8800-fd3c660fdcbf','ciencias-humanas',1,'','','c6c77edc-e911-45b2-b0b0-7a9c2b0babf9.jpg','2026-11-29 22:14:15','2026-11-29 22:14:15'),('e8e2de53-9d45-403c-a869-cc2fc5f9fc26','ciencias-da-natureza',4,'','','44550d52-07ec-460a-84d2-0fda968fec39.jpg','2026-11-29 22:12:44','2026-11-29 22:12:44'),('eb1ba24e-00b9-4cb3-acc0-6032974fb3b6','ciencias-da-natureza',2,'','','b94d3170-1ec5-46c3-a940-471428d87ac7.jpg','2026-11-29 22:11:03','2026-11-29 22:11:03'),('ede4ec4f-36a9-4ae9-b0df-62f6421c3b38','linguagens',2,'','','ca4ef7b5-56aa-4101-9ed1-f120593b4e73.jpg','2026-11-29 22:16:33','2026-11-29 22:16:33'),('fa040661-8696-433f-a2cf-020d9278825f','ciencias-da-natureza',4,'','','8bf8c93e-d6f2-4ddd-9981-1e96d294c6c4.jpg','2026-11-29 22:12:45','2026-11-29 22:12:45');
/*!40000 ALTER TABLE `fotos` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-30 18:50:19
