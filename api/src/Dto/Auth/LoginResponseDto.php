<?php

declare(strict_types=1);

namespace App\Dto\Auth;

final class LoginResponseDto
{
    public function __construct(
        public readonly UserDto $user,
    ) {
    }
}
