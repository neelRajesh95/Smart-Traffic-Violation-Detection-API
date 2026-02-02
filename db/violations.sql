-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 02, 2026 at 03:01 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `traffic_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `violations`
--

CREATE TABLE `violations` (
  `id` int(10) NOT NULL,
  `camera_id` varchar(100) DEFAULT NULL,
  `vehicle_number` varchar(100) DEFAULT NULL,
  `violation_type` varchar(100) DEFAULT NULL,
  `timestamp` timestamp NULL DEFAULT NULL,
  `location` varchar(100) DEFAULT NULL,
  `speed` int(10) DEFAULT NULL,
  `status` varchar(100) NOT NULL DEFAULT 'pending_review',
  `reviewed_by` varchar(100) DEFAULT NULL,
  `reviewed_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `violations`
--

INSERT INTO `violations` (`id`, `camera_id`, `vehicle_number`, `violation_type`, `timestamp`, `location`, `speed`, `status`, `reviewed_by`, `reviewed_at`, `created_at`) VALUES
(1, 'CAM1253', 'GJ01AB1934', 'speeding', '2025-10-29 17:30:00', 'SG Highway', 92, 'confirmed', 'officer789', '2026-02-02 13:54:08', '2026-02-02 13:42:14'),
(2, 'CAM1253', 'GJ01AB134', 'speeding', '2025-10-29 17:30:00', 'SG Highway', 92, 'confirmed', 'officer789', '2026-02-02 13:57:38', '2026-02-02 13:55:26'),
(3, 'CAM1253', 'GJ01AB13654', 'red_light', '2025-10-29 17:30:00', 'SG Highway', 92, 'pending_review', NULL, NULL, '2026-02-02 13:56:01'),
(4, 'CAM1253', 'GJ01AB13654', 'lane_violation', '2025-10-29 17:30:00', 'malviya nagar', 92, 'pending_review', NULL, NULL, '2026-02-02 13:56:47'),
(5, 'CAM1253', 'GJ01A56513654', 'lane_violation', '2025-10-29 17:30:00', 'malviya nagar', 92, 'pending_review', NULL, NULL, '2026-02-02 13:57:15');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `violations`
--
ALTER TABLE `violations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `violations`
--
ALTER TABLE `violations`
  MODIFY `id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
