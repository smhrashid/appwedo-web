<?php

declare(strict_types=1);

/*
 * Settings for the contact and quote forms.
 * This file is in a public repository: never put a password in it.
 */
return [
    // Where form messages are delivered.
    'to' => 'info@appwedo.com',

    // The sender. It must be a real mailbox on this server's own domain, or
    // messages are likely to be marked as spam. Replies go to the visitor.
    'from' => 'info@appwedo.com',
    'from_name' => 'Appwedo website',

    // How many messages one visitor (IP address) may send in the time window.
    'max_messages' => 10,
    'window_seconds' => 600,
];
