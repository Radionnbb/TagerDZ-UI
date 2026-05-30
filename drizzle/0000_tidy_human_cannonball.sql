CREATE TABLE `merchantSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`deliveryProvider` enum('ecom_delivery','dhd_ecotrack','none') DEFAULT 'none',
	`deliveryApiKey` varchar(255),
	`deliveryApiToken` varchar(255),
	`bankAccountNumber` varchar(255),
	`bankRibNumber` varchar(255),
	`whatsappNumber` varchar(20),
	`satimMerchantId` varchar(255),
	`satimApiKey` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `merchantSettings_id` PRIMARY KEY(`id`),
	CONSTRAINT `merchantSettings_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `socialMediaTokens` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`platform` enum('facebook','instagram','tiktok','telegram','whatsapp') NOT NULL,
	`pageId` varchar(255),
	`pageName` varchar(255),
	`accessToken` longtext NOT NULL,
	`refreshToken` longtext,
	`tokenExpiresAt` timestamp,
	`scope` text,
	`metadata` longtext,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `socialMediaTokens_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`openId` varchar(64) NOT NULL,
	`name` text,
	`email` varchar(320),
	`loginMethod` varchar(64),
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_openId_unique` UNIQUE(`openId`)
);
