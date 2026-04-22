<?php

declare(strict_types=1);

namespace App\Dto\Auth;

use OpenApi\Attributes as OA;
use Symfony\Component\Validator\Constraints as Assert;

final class LoginRequestDto
{
    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Email]
        #[OA\Property(example: 'test@prefact.local')]
        public readonly string $email,

        #[Assert\NotBlank]
        #[Assert\Length(min: 4, max: 255)]
        #[OA\Property(example: 'test')]
        public readonly string $password,

        #[OA\Property(
            description: 'Keep the session alive for 24 hours via a persistent cookie.',
            example: false,
        )]
        public readonly bool $rememberMe = false,
    ) {
    }
}
