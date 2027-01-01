CREATE TABLE `details` (
	`id` integer PRIMARY KEY NOT NULL,
	`ceremony` text NOT NULL,
	`ceremony_time` text NOT NULL,
	`reception` text NOT NULL,
	`reception_time` text NOT NULL,
	`deadline` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `guests` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`seats` integer NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`count` integer DEFAULT 0 NOT NULL,
	`note` text DEFAULT '' NOT NULL
);
