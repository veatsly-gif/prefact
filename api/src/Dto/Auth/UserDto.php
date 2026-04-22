<?php

declare(strict_types=1);

namespace App\Dto\Auth;

use App\Entity\User;
use OpenApi\Attributes as OA;

final class UserDto
{
    public function __construct(
        #[OA\Property(format: 'uuid')]
        public readonly string $id,

        #[OA\Property(format: 'email')]
        public readonly string $email,

        public readonly ?string $displayName,

        /** @var list<string> */
        #[OA\Property(type: 'array', items: new OA\Items(type: 'string'))]
        public readonly array $roles,
    ) {
    }

    public static function fromEntity(User $user): self
    {
        return new self(
            id: $user->getId()->toRfc4122(),
            email: $user->getEmail(),
            displayName: $user->getDisplayName(),
            roles: $user->getRoles(),
        );
    }
}
